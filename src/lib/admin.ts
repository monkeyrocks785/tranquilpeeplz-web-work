import "server-only";
import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";
import { io } from "next/cache";

const COOKIE = "tp_admin";
const MAX_AGE = 60 * 60 * 12; // 12 hours

function secret(): string {
  const s = process.env.SESSION_SECRET || process.env.ADMIN_PASSCODE;
  if (!s) throw new Error("SESSION_SECRET is not set.");
  return s;
}

function sign(value: string): string {
  return createHmac("sha256", secret()).update(value).digest("hex");
}

/** Passcode check uses a constant-time compare to blunt timing attacks. */
export function verifyPasscode(input: string): boolean {
  const expected = process.env.ADMIN_PASSCODE;
  if (!expected) return false;

  const a = Buffer.from(input);
  const b = Buffer.from(expected);
  if (a.length !== b.length) {
    /* still burn a comparison so length isn't leaked */
    timingSafeEqual(b, b);
    return false;
  }
  return timingSafeEqual(a, b);
}

/** Sets a signed session cookie after a successful login. */
export async function createSession(): Promise<void> {
  const payload = `admin.${Date.now()}`;
  const store = await cookies();
  store.set(COOKIE, `${payload}.${sign(payload)}`, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function destroySession(): Promise<void> {
  const store = await cookies();
  store.delete(COOKIE);
}

/** True when a valid, unexpired admin session cookie is present. */
export async function isAdmin(): Promise<boolean> {
  /* Session expiry is compared against Date.now(); io() defers that read
     to request time while the PPR shell for /admin/dashboard prerenders. */
  await io();
  const store = await cookies();
  const raw = store.get(COOKIE)?.value;
  if (!raw) return false;

  const dot = raw.lastIndexOf(".");
  if (dot < 0) return false;

  const payload = raw.slice(0, dot);
  const mac = raw.slice(dot + 1);
  const expected = sign(payload);

  const a = Buffer.from(mac);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return false;

  const issuedAt = Number(payload.split(".")[1]);
  if (!Number.isFinite(issuedAt)) return false;
  return Date.now() - issuedAt < MAX_AGE * 1000;
}

import {
  pgTable,
  pgEnum,
  uuid,
  text,
  varchar,
  integer,
  boolean,
  timestamp,
  jsonb,
  index,
} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";

/**
 * Job lifecycle:
 *   pending → submitted via /post-a-job, awaiting admin approval
 *   open    → approved, visible on /job-search
 *   closed  → rejected or taken down
 */
export const jobStatusEnum = pgEnum("job_status", ["pending", "open", "closed"]);

export const applicationStatusEnum = pgEnum("application_status", [
  "applied",
  "reviewing",
  "interview",
  "offered",
  "rejected",
]);

export const employmentTypeEnum = pgEnum("employment_type", [
  "full-time",
  "part-time",
  "contract",
  "internship",
]);

export const workModeEnum = pgEnum("work_mode", [
  "onsite",
  "hybrid",
  "remote",
]);

export const companies = pgTable("companies", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar("name", { length: 160 }).notNull(),
  website: varchar("website", { length: 255 }),
  logoUrl: varchar("logo_url", { length: 512 }),
  createdAt: timestamp("created_at", { withTimezone: true })
    .default(sql`now()`)
    .notNull(),
});

export const jobs = pgTable(
  "jobs",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    slug: varchar("slug", { length: 200 }).notNull().unique(),
    status: jobStatusEnum("status").notNull().default("pending"),

    title: varchar("title", { length: 200 }).notNull(),
    companyId: uuid("company_id").references(() => companies.id, {
      onDelete: "set null",
    }),
    /** Denormalised so the board renders without a join. */
    companyName: varchar("company_name", { length: 160 }).notNull(),

    industry: varchar("industry", { length: 120 }).notNull(),
    location: varchar("location", { length: 160 }).notNull(),
    workMode: workModeEnum("work_mode").notNull().default("onsite"),
    employmentType: employmentTypeEnum("employment_type")
      .notNull()
      .default("full-time"),

    experienceMin: integer("experience_min").notNull().default(0),
    experienceMax: integer("experience_max").notNull().default(0),
    salaryMin: integer("salary_min"),
    salaryMax: integer("salary_max"),
    openings: integer("openings").notNull().default(1),
    featured: boolean("featured").notNull().default(false),

    summary: text("summary").notNull(),
    description: text("description").notNull().default(""),
    responsibilities: jsonb("responsibilities").$type<string[]>().notNull().default([]),
    requirements: jsonb("requirements").$type<string[]>().notNull().default([]),
    skills: jsonb("skills").$type<string[]>().notNull().default([]),

    /** Contact who submitted a public posting. */
    contactName: varchar("contact_name", { length: 160 }),
    contactEmail: varchar("contact_email", { length: 255 }),
    contactPhone: varchar("contact_phone", { length: 40 }),

    createdAt: timestamp("created_at", { withTimezone: true })
      .default(sql`now()`)
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .default(sql`now()`)
      .notNull(),
  },
  (t) => [index("jobs_status_idx").on(t.status), index("jobs_industry_idx").on(t.industry)],
);

export const applications = pgTable(
  "applications",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    jobId: uuid("job_id")
      .notNull()
      .references(() => jobs.id, { onDelete: "cascade" }),
    status: applicationStatusEnum("status").notNull().default("applied"),

    name: varchar("name", { length: 160 }).notNull(),
    email: varchar("email", { length: 255 }).notNull(),
    phone: varchar("phone", { length: 40 }),
    resumeUrl: varchar("resume_url", { length: 512 }),
    note: text("note"),

    createdAt: timestamp("created_at", { withTimezone: true })
      .default(sql`now()`)
      .notNull(),
  },
  (t) => [index("applications_job_idx").on(t.jobId)],
);

export const contactMessages = pgTable(
  "contact_messages",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    name: varchar("name", { length: 160 }).notNull(),
    email: varchar("email", { length: 255 }).notNull(),
    phone: varchar("phone", { length: 40 }),
    subject: varchar("subject", { length: 255 }),
    message: text("message").notNull(),
    read: boolean("read").notNull().default(false),
    createdAt: timestamp("created_at", { withTimezone: true })
      .default(sql`now()`)
      .notNull(),
  },
  (t) => [index("contact_read_idx").on(t.read)],
);

export const blogPosts = pgTable(
  "blog_posts",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    slug: varchar("slug", { length: 220 }).notNull().unique(),
    title: varchar("title", { length: 300 }).notNull(),
    excerpt: text("excerpt").notNull().default(""),
    body: text("body").notNull().default(""),
    category: varchar("category", { length: 80 }).notNull().default("Insights"),
    coverUrl: varchar("cover_url", { length: 512 }),
    author: varchar("author", { length: 160 }).default("Tranquil Peeplz"),
    readMinutes: integer("read_minutes").notNull().default(5),
    published: boolean("published").notNull().default(false),
    publishedAt: timestamp("published_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .default(sql`now()`)
      .notNull(),
  },
  (t) => [index("blog_published_idx").on(t.published)],
);

export const emailLogs = pgTable(
  "email_logs",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    kind: varchar("kind", { length: 80 }).notNull(),
    to: varchar("to", { length: 255 }).notNull(),
    subject: varchar("subject", { length: 300 }).notNull(),
    body: text("body"),
    status: varchar("status", { length: 24 }).notNull().default("queued"),
    error: text("error"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .default(sql`now()`)
      .notNull(),
  },
  (t) => [index("email_kind_idx").on(t.kind)],
);

export type Job = typeof jobs.$inferSelect;
export type NewJob = typeof jobs.$inferInsert;
export type Application = typeof applications.$inferSelect;
export type ContactMessage = typeof contactMessages.$inferSelect;
export type BlogPost = typeof blogPosts.$inferSelect;
export type EmailLog = typeof emailLogs.$inferSelect;

"use client";

import { useEffect } from "react";

/**
 * Reimplements the reference site's jQuery behaviors (all WP scripts were
 * stripped from the captures):
 *
 * 1. Astra scroll-to-top (#ast-scroll-top): visible after 100px of scroll,
 *    smooth-scrolls back to the top on click.
 * 2. WP Responsive Menu: the fixed mobile bar's hamburger toggles the
 *    slide-down menu (#mg-wprm-wrap) via the cbp-spmenu-open class.
 *
 * The client marquee script lives inline in the home content (it runs during
 * the initial document parse, before hydration).
 */
export function RefScripts() {
  useEffect(() => {
    const scrollTop = document.getElementById("ast-scroll-top");
    const onScroll = () => {
      if (!scrollTop) return;
      scrollTop.style.display = window.scrollY > 100 ? "block" : "none";
    };
    const onScrollClick = () => window.scrollTo({ top: 0, behavior: "smooth" });
    window.addEventListener("scroll", onScroll, { passive: true });
    scrollTop?.addEventListener("click", onScrollClick);

    const hamburger = document.querySelector<HTMLElement>("#wprmenu_bar .hamburger");
    const menu = document.getElementById("mg-wprm-wrap");
    const onToggle = () => {
      if (!hamburger || !menu) return;
      const open = menu.classList.toggle("cbp-spmenu-open");
      hamburger.classList.toggle("is-active", open);
      hamburger.setAttribute("aria-expanded", String(open));
      document.documentElement.style.overflow = open ? "hidden" : "";
    };
    const onMenuKey = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onToggle();
      }
    };
    hamburger?.addEventListener("click", onToggle);
    hamburger?.addEventListener("keydown", onMenuKey);

    return () => {
      window.removeEventListener("scroll", onScroll);
      scrollTop?.removeEventListener("click", onScrollClick);
      hamburger?.removeEventListener("click", onToggle);
      hamburger?.removeEventListener("keydown", onMenuKey);
      document.documentElement.style.overflow = "";
    };
  }, []);

  return null;
}

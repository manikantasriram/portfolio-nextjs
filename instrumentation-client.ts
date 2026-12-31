/**
 * PostHog, loaded after the page is idle and only on the production host.
 * No SDK is bundled, no text or form input is captured, and sessions are not recorded.
 */
interface PostHog {
  init: (token: string, options: Record<string, unknown>) => void;
  capture: (event: string, properties?: Record<string, string>) => void;
}

declare global {
  interface Window {
    posthog?: PostHog;
  }
}

const TOKEN = "phc_wAauDVzYmutju2vzZ9pusfbKT6ocwZxeGWrJPBeRhgvg";
const HOSTS = ["manikantasriram.vercel.app", "manikantasriram.com"];

function load() {
  const script = document.createElement("script");
  script.src = "https://us-assets.i.posthog.com/static/array.js";
  script.async = true;
  script.crossOrigin = "anonymous";
  script.onload = () =>
    window.posthog?.init(TOKEN, {
      api_host: "https://us.i.posthog.com",
      defaults: "2026-08-30",
      capture_pageview: true,
      capture_pageleave: true,
      capture_exceptions: true,
      mask_all_text: true,
      mask_all_element_attributes: true,
      disable_session_recording: true,
      autocapture: false,
      person_profiles: "identified_only",
    });
  document.head.append(script);
}

function eventFor(link: HTMLAnchorElement): string | undefined {
  const href = link.getAttribute("href") ?? "";
  if (link.hasAttribute("download")) return "resume_download_clicked";
  if (href.startsWith("mailto:")) return "email_clicked";
  if (href.endsWith("#contact")) return "contact_clicked";
  if (href.includes("linkedin.com")) return "linkedin_clicked";
  if (href.startsWith("/work/")) return "case_study_clicked";
  if (link.closest("#work") && href.startsWith("http")) return "project_link_clicked";
  if (href.includes("github.com")) return "github_clicked";
}

if (HOSTS.includes(location.hostname)) {
  addEventListener("load", () => ("requestIdleCallback" in window ? requestIdleCallback(load, { timeout: 4000 }) : setTimeout(load, 2000)), {
    once: true,
  });

  document.addEventListener("click", (e) => {
    const link = e.target instanceof Element ? e.target.closest("a") : null;
    const event = link && eventFor(link);
    if (!event) return;
    window.posthog?.capture(event, {
      location: link.closest<HTMLElement>("[data-region]")?.dataset.region ?? "other",
      href: link.href.startsWith("mailto:") ? "" : link.href,
    });
  });

  document.addEventListener("submit", (e) => {
    if (e.target instanceof HTMLFormElement && e.target.dataset.form === "contact") window.posthog?.capture("contact_form_submitted");
  });
}

export {};

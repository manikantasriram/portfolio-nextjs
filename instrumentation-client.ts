/**
 * Lightweight PostHog bootstrap for the statically exported portfolio.
 * No analytics SDK is added to the main JS bundle.
 * Production only; excludes local development and preview deployments.
 */
type Analytics = {
  init: (token: string, options: Record<string, unknown>) => void;
  capture: (event: string, properties?: Record<string, string>) => void;
};
declare global {
  interface Window { posthog?: Analytics }
}

const token = "phc_wAauDVzYmutju2vzZ9pusfbKT6ocwZxeGWrJPBeRhgvg";
const host = "https://us.i.posthog.com";

if (window.location.hostname === "manikantasriram.vercel.app" ||
    window.location.hostname === "manikantasriram.com") {
  const script = document.createElement("script");
  script.src = "https://us-assets.i.posthog.com/static/array.js";
  script.async = true;
  script.crossOrigin = "anonymous";
  script.onload = () => {
    if (!window.posthog) return;
    window.posthog.init(token, {
      api_host: host,
      defaults: "2026-08-30",
      capture_pageview: true,
      capture_pageleave: true,
      // Report uncaught browser exceptions and unhandled promise rejections.
      capture_exceptions: true,
      // Avoid capturing contact-form fields or other visitor-entered content.
      mask_all_text: true,
      mask_all_element_attributes: true,
      disable_session_recording: true,
      autocapture: false,
      person_profiles: "identified_only",
    });
  };
  // Analytics waits until the page has loaded and the main thread is free.
  const load = () => {
    const add = () => document.head.appendChild(script);
    if (window.requestIdleCallback) window.requestIdleCallback(add, { timeout: 4000 });
    else setTimeout(add, 2000);
  };
  if (document.readyState === "complete") load();
  else window.addEventListener("load", load, { once: true });

  document.addEventListener("submit", (event) => {
    const form = event.target;
    if (form instanceof HTMLFormElement && form.classList.contains("cform")) {
      window.posthog?.capture("contact_form_submitted");
    }
  }, { capture: true });

  document.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const anchor = target.closest("a[href]");
    if (!anchor) return;
    const href = anchor.getAttribute("href") || "";
    const label = (anchor.textContent || "").trim().toLowerCase();
    const location = anchor.closest("#contact") ? "contact" :
      anchor.closest(".hero") ? "hero" : anchor.closest(".nav") ? "navigation" :
      anchor.closest("#projects") ? "projects" : anchor.closest("#video") ? "reels" : "other";

    let name: string | undefined;
    if (href.toLowerCase().endsWith(".pdf") || anchor.hasAttribute("download")) name = "resume_download_clicked";
    else if (href.includes("linkedin.com")) name = "linkedin_clicked";
    else if (href.includes("github.com")) name = "github_clicked";
    else if (href.startsWith("mailto:")) name = "email_clicked";
    else if (href === "#contact") name = "contact_clicked";
    else if (anchor.closest("#projects") && href.startsWith("http")) name = "project_link_clicked";
    if (name) window.posthog?.capture(name, {
      location,
      ...(name === "project_link_clicked" ? { link_label: label.slice(0, 80) } : {}),
    });
  }, { capture: true });
}

export {};

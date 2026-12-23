import posthog from "posthog-js";

// Leave a missing token unset and the client uninitialized rather than passing an empty or placeholder key.
const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN?.trim();
const host = process.env.NEXT_PUBLIC_POSTHOG_HOST?.trim();

if (token) {
  posthog.init(token, {
    api_host: host || undefined,
    ui_host: host?.includes("eu.") ? "https://eu.posthog.com" : "https://us.posthog.com", // The PostHog app for your region
    // Include the defaults option as required by PostHog
    defaults: "2026-08-30",
    // Enables capturing unhandled exceptions via Error Tracking
    capture_exceptions: true,
    // Turn on debug in development mode
    debug: process.env.NODE_ENV === "development",
    // Service identity for PostHog Logs; only lines sent via posthog.logger are exported (console capture stays off)
    logs: {
      serviceName: "portfolio-web",
      environment: process.env.NODE_ENV,
    },
  });
  posthog.logger.info("portfolio client initialized");
} else if (process.env.NODE_ENV === "development") {
  console.error(
    "NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN is configured",
  );
}

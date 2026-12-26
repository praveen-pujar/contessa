// src/lib/analytics.ts
import posthog from "posthog-js";

const POSTHOG_KEY = import.meta.env.VITE_PUBLIC_POSTHOG_KEY;
const POSTHOG_HOST = import.meta.env.VITE_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com";

let initialized = false;

export function initAnalytics() {
  if (initialized || !POSTHOG_KEY || typeof window === "undefined") return;
  posthog.init(POSTHOG_KEY, {
    api_host: POSTHOG_HOST,
    person_profiles: "identified_only",
    capture_pageview: false, // Tracked manually via React Router below
    capture_pageleave: true,
  });
  initialized = true;
}

export function trackPageView(path: string) {
  if (!initialized) return;
  posthog.capture("$pageview", { $current_url: window.location.origin + path });
}

export function trackEvent(eventName: string, props: Record<string, unknown> = {}) {
  if (!initialized) return;
  posthog.capture(eventName, props);
}
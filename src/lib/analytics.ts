import type { TrackEventType } from "@/types/theme";

export function trackEvent(
  eventType: TrackEventType,
  eventData: Record<string, string | number | boolean>
): void {
  if (typeof window === "undefined") {
    return;
  }

  fetch("/api/track", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      event: eventType,
      data: eventData,
    }),
  }).catch(() => {
    // Non-blocking analytics call; ignore network failures.
  });
}

"use client";

import posthog from "posthog-js";

type Props = React.ComponentPropsWithoutRef<"a"> & {
  /** PostHog event name captured when the link is clicked. */
  event: string;
  /** Non-PII properties sent with the event. */
  eventProps?: Record<string, string>;
};

/** An anchor that captures a PostHog event on click; lets server components track link clicks. */
export function TrackedLink({ event, eventProps, onClick, ...rest }: Props) {
  return (
    <a
      {...rest}
      onClick={(e) => {
        posthog.capture(event, eventProps);
        onClick?.(e);
      }}
    />
  );
}

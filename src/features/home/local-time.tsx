"use client";

import { useSyncExternalStore } from "react";
import { site } from "@/content/site";

const formatter = new Intl.DateTimeFormat("en-GB", {
  month: "long",
  day: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
  timeZone: site.timeZone,
});

function studioTime() {
  const parts = Object.fromEntries(
    formatter.formatToParts(new Date()).map(({ type, value }) => [type, value]),
  );
  return `${parts.month} ${parts.day}, ${parts.hour}:${parts.minute}:${parts.second}`;
}

function subscribe(onChange: () => void) {
  const timer = setInterval(onChange, 1000);
  return () => clearInterval(timer);
}

/** Blank in the prerendered HTML: a build-time clock would be wrong. */
export function LocalTime() {
  const time = useSyncExternalStore(subscribe, studioTime, () => null);
  return (
    <p className="text-on-dark-muted">
      Local time: <span className="text-white tabular-nums">{time ?? "--:--:--"}</span>
    </p>
  );
}

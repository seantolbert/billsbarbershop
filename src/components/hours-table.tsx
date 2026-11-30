"use client";

import { useSyncExternalStore } from "react";

type Hours = { day: string; dayIndex: number; opens: string; closes: string; label: string };

const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

/** "dayIndex|minutes" in the shop's timezone. A string so equal snapshots compare equal. */
function nowKey(timezone: string) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: timezone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  return `${day}|${Number(get("hour")) * 60 + Number(get("minute"))}`;
}

function subscribe(callback: () => void) {
  const id = window.setInterval(callback, 30_000);
  return () => window.clearInterval(id);
}

export function HoursTable({ hours, timezone }: { hours: Hours[]; timezone: string }) {
  const key = useSyncExternalStore(subscribe, () => nowKey(timezone), () => null);
  const [today, minutes] = key ? key.split("|").map(Number) : [null, null];
  const todayHours = hours.find((h) => h.dayIndex === today);
  const openNow =
    todayHours && minutes !== null
      ? minutes >= toMinutes(todayHours.opens) && minutes < toMinutes(todayHours.closes)
      : null;

  return (
    <div>
      <p className="mb-4 h-6 text-sm font-medium" aria-live="polite">
        {openNow === null ? null : openNow ? (
          <span className="inline-flex items-center gap-2 text-ink">
            <span className="size-2.5 rounded-full bg-positive" aria-hidden />
            Open now until {todayHours?.label.split("–")[1]?.trim()}
          </span>
        ) : (
          <span className="inline-flex items-center gap-2 text-muted">
            <span className="size-2.5 rounded-full bg-muted" aria-hidden />
            Closed right now
          </span>
        )}
      </p>
      <table className="w-full text-left">
        <caption className="sr-only">Opening hours</caption>
        <tbody>
          {hours.map((h) => {
            const isToday = h.dayIndex === today;
            return (
              <tr
                key={h.day}
                className={`border-b border-rule last:border-0 ${isToday ? "font-semibold text-ink" : "text-muted"}`}
                aria-current={isToday ? "date" : undefined}
              >
                <th scope="row" className="py-3 pr-4 font-[inherit]">
                  <span className="flex items-center gap-2">
                    {isToday && <span className="h-4 w-1 rounded-full bg-wood" aria-hidden />}
                    {h.day}
                    {isToday && <span className="sr-only">(today)</span>}
                  </span>
                </th>
                <td className="py-3 text-right tabular-nums">{h.label}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

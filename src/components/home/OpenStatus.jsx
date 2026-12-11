"use client";

import { useSyncExternalStore } from "react";
import { HOURS, SITE } from "@/data/site-data";

const format = (h) => `${h % 12 || 12}:00 ${h >= 12 ? "PM" : "AM"}`;
const hoursFor = (day) => (day === "Sat" || day === "Sun" ? HOURS.weekend : HOURS.weekday);

function getStatus() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: SITE.timeZone,
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(new Date());

  const get = (type) => parts.find((p) => p.type === type).value;
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const day = get("weekday");
  const time = Number(get("hour")) + Number(get("minute")) / 60;
  const { open, close } = hoursFor(day);

  if (time >= open && time < close) return `open|Open now · until ${format(close)}`;

  const nextDay = time >= close ? days[(days.indexOf(day) + 1) % 7] : day;
  return `closed|Closed · opens ${format(hoursFor(nextDay).open)}`;
}

function subscribe(onChange) {
  const id = setInterval(onChange, 60_000);
  return () => clearInterval(id);
}

export default function OpenStatus() {
  const status = useSyncExternalStore(subscribe, getStatus, () => "checking|Checking hours…");
  const [state, text] = status.split("|");

  return (
    <div className="mb-6 inline-flex items-center gap-2.5 rounded-full bg-white px-4 py-2 text-sm font-bold shadow-sm">
      <span
        className={`size-2.5 rounded-full ring-4 ${
          state === "closed" ? "bg-berbere ring-berbere/20" : "bg-green-600 ring-green-600/20"
        }`}
      />
      {text}
    </div>
  );
}
"use client";

import { useSaved } from "./use-saved";

export function useRsvp(id: number) {
  const [rsvps, setRsvps] = useSaved<number[]>("rsvps", []);
  const going = rsvps.includes(id);
  const toggle = () => setRsvps(going ? rsvps.filter((other) => other !== id) : [...rsvps, id]);
  return [going, toggle] as const;
}

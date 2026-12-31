"use client";

import { useSaved } from "./use-saved";

export const defaultProfile = {
  name: "Demo member",
  photo: "",
  matric: "",
  programme: "",
  level: "100 level",
  city: "",
  bio: "",
  github: "",
  linkedin: "",
  portfolio: "",
  track: "Web engineering",
  experience: "Beginner",
  hours: "3 to 5 hours",
  skills: [] as string[],
  lookingForTeam: true,
  openToMentor: false,
  emailEvents: true,
  emailProjects: true,
  emailSessions: false,
  reminders: true,
  showInDirectory: true,
  showEmail: false,
  showLinks: true,
};

export type Profile = typeof defaultProfile;

// Merged with the defaults so profiles saved before a field existed still work.
export function useProfile() {
  const [saved, save] = useSaved<Partial<Profile>>("profile", {});
  const profile: Profile = { ...defaultProfile, ...saved };
  const update = (change: Partial<Profile>) => save({ ...saved, ...change });
  return [profile, update] as const;
}

export const initials = (name: string) => name.split(" ").filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join("");

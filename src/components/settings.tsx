"use client";

import { type ChangeEvent, type FormEvent, type ReactNode, useState } from "react";
import { type Profile, useProfile } from "@/lib/profile";
import Avatar from "./avatar";
import { panel } from "./dashboard-ui";
import { btn, Field } from "./ui";

const sections = ["Profile", "Hub preferences", "Notifications", "Privacy", "Account"] as const;
const tracks = ["Web engineering", "Mobile apps", "AI and data", "Product design", "Cloud and security"];
const skills = ["HTML and CSS", "JavaScript", "React", "Python", "Flutter", "Figma", "SQL", "Git", "Cloud", "Technical writing", "Project management"];
const input = "mt-2 w-full rounded-xl border border-navy/15 bg-white px-4 font-normal focus:border-navy";

function Card({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return (
    <section className={`${panel} md:p-8`}>
      <h2 className="text-xl font-bold">{title}</h2>
      <p className="mt-1 mb-6 text-sm text-slate">{text}</p>
      {children}
    </section>
  );
}

function Select({ label, name, value, options }: { label: string; name: string; value: string; options: string[] }) {
  return (
    <label className="block text-sm font-semibold">
      {label}
      <select name={name} defaultValue={value} className={`${input} h-12`}>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </label>
  );
}

function Toggle({ label, text, checked, onChange }: { label: string; text: string; checked: boolean; onChange: (on: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-6 py-4">
      <span>
        <span className="block font-semibold">{label}</span>
        <span className="text-sm text-slate">{text}</span>
      </span>
      <input type="checkbox" role="switch" checked={checked} onChange={(e) => onChange(e.target.checked)} className="peer sr-only" />
      <span aria-hidden className="relative h-7 w-12 shrink-0 rounded-full bg-navy/15 transition peer-checked:bg-navy peer-focus-visible:outline-2 peer-focus-visible:outline-red after:absolute after:top-1 after:left-1 after:size-5 after:rounded-full after:bg-white after:transition peer-checked:after:translate-x-5" />
    </label>
  );
}

// A form that saves its named fields to the profile.
function SaveForm({ onSave, children }: { onSave: (data: FormData) => void; children: ReactNode }) {
  const [saved, setSaved] = useState(false);
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    onSave(new FormData(e.currentTarget));
    setSaved(true);
  }
  return (
    <form onSubmit={submit} onInput={() => setSaved(false)}>
      {children}
      <div className="mt-8 flex items-center gap-4">
        <button className={btn.navy}>Save changes</button>
        <p role="status" className="text-sm text-slate">{saved ? "✓ Saved in this browser" : ""}</p>
      </div>
    </form>
  );
}

const text = (data: FormData, keys: (keyof Profile)[]) => Object.fromEntries(keys.map((k) => [k, String(data.get(k) ?? "").trim()]));

export default function Settings() {
  const [profile, update] = useProfile();
  const [section, setSection] = useState<(typeof sections)[number]>("Profile");
  const [photoError, setPhotoError] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");

  const checks = [profile.photo, profile.programme, profile.bio, profile.github || profile.linkedin || profile.portfolio, profile.skills.length];
  const complete = Math.round((checks.filter(Boolean).length / checks.length) * 100);

  async function choosePhoto(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      // Shrink to a small square so it fits in browser storage.
      const bitmap = await createImageBitmap(file);
      const side = Math.min(bitmap.width, bitmap.height);
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = 256;
      canvas.getContext("2d")!.drawImage(bitmap, (bitmap.width - side) / 2, (bitmap.height - side) / 2, side, side, 0, 0, 256, 256);
      update({ photo: canvas.toDataURL("image/jpeg", 0.85) });
      setPhotoError("");
    } catch {
      setPhotoError("That file could not be read as an image.");
    }
  }

  function changePassword(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    if (data.get("next") !== data.get("confirm")) return setPasswordMessage("The new passwords do not match.");
    e.currentTarget.reset();
    setPasswordMessage("Accounts are not connected yet, so no password was changed.");
  }

  return (
    <div className="space-y-6">
      <div className={`${panel} flex flex-wrap items-center gap-6 md:p-8`}>
        <Avatar name={profile.name} photo={profile.photo} className="size-24 text-2xl" />
        <div className="min-w-52 flex-1">
          <p className="text-2xl font-bold tracking-tight">{profile.name}</p>
          <p className="text-slate">{profile.track} · {profile.level}</p>
          <div className="mt-4 flex max-w-sm items-center gap-3">
            <div role="progressbar" aria-label="Profile completeness" aria-valuenow={complete} aria-valuemin={0} aria-valuemax={100} className="h-2 flex-1 overflow-hidden rounded-full bg-mist">
              <div className="h-full rounded-full bg-red transition-all" style={{ width: `${complete}%` }} />
            </div>
            <span className="text-sm font-semibold">{complete}% complete</span>
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <label className={`${btn.outline} cursor-pointer focus-within:outline-2 focus-within:outline-red`}>
            {profile.photo ? "Change photo" : "Upload photo"}
            <input type="file" accept="image/*" onChange={choosePhoto} className="sr-only" />
          </label>
          {profile.photo && <button type="button" onClick={() => update({ photo: "" })} className="text-sm font-semibold text-red-dark">Remove</button>}
        </div>
        {photoError && <p role="alert" className="w-full text-sm text-red-dark">{photoError}</p>}
      </div>

      <div className="grid items-start gap-6 xl:grid-cols-[230px_1fr]">
        <nav aria-label="Settings sections" className="flex gap-1 overflow-x-auto rounded-2xl bg-white p-2 xl:flex-col">
          {sections.map((s) => (
            <button key={s} type="button" aria-pressed={section === s} onClick={() => setSection(s)} className="rounded-xl px-4 py-3 text-left text-sm font-semibold whitespace-nowrap text-steel hover:bg-mist aria-pressed:bg-navy aria-pressed:text-white">{s}</button>
          ))}
        </nav>

        <div className="min-w-0 space-y-6" key={section}>
          {section === "Profile" && (
            <SaveForm onSave={(d) => update(text(d, ["name", "matric", "programme", "level", "city", "bio", "github", "linkedin", "portfolio"]))}>
              <Card key={JSON.stringify([profile.name, profile.matric, profile.programme, profile.level, profile.city, profile.bio, profile.github, profile.linkedin, profile.portfolio])} title="Personal details" text="How other members will know you.">
                <div className="grid gap-5 md:grid-cols-2">
                  <Field label="Full name" name="name" defaultValue={profile.name} required />
                  <Field label="Student email" defaultValue="member@example.com" readOnly hint="Set by your account." />
                  <Field label="Matric number" name="matric" defaultValue={profile.matric} />
                  <Field label="Programme" name="programme" defaultValue={profile.programme} placeholder="e.g. BSc Computer Science" />
                  <Select label="Level" name="level" value={profile.level} options={["100 level", "200 level", "300 level", "400 level", "Postgraduate"]} />
                  <Field label="City" name="city" defaultValue={profile.city} />
                  <label className="block text-sm font-semibold md:col-span-2">
                    Short bio
                    <textarea name="bio" rows={4} maxLength={300} defaultValue={profile.bio} placeholder="What you like building, and what you want to learn." className={`${input} py-3`} />
                  </label>
                </div>
                <h3 className="mt-8 mb-4 font-bold">Links</h3>
                <div className="grid gap-5 md:grid-cols-3">
                  <Field label="GitHub" name="github" type="url" defaultValue={profile.github} placeholder="https://github.com/..." />
                  <Field label="LinkedIn" name="linkedin" type="url" defaultValue={profile.linkedin} placeholder="https://linkedin.com/in/..." />
                  <Field label="Portfolio" name="portfolio" type="url" defaultValue={profile.portfolio} placeholder="https://..." />
                </div>
              </Card>
            </SaveForm>
          )}

          {section === "Hub preferences" && (
            <SaveForm onSave={(d) => update({ ...text(d, ["track", "experience", "hours"]), skills: d.getAll("skills").map(String) })}>
              <Card title="How you want to take part" text="Used to match you with teams and events.">
                <div className="grid gap-5 md:grid-cols-3">
                  <Select label="Build track" name="track" value={profile.track} options={tracks} />
                  <Select label="Experience" name="experience" value={profile.experience} options={["Beginner", "Intermediate", "Advanced"]} />
                  <Select label="Time each week" name="hours" value={profile.hours} options={["1 to 2 hours", "3 to 5 hours", "6 to 10 hours", "More than 10 hours"]} />
                </div>
                <fieldset className="mt-8">
                  <legend className="mb-3 font-bold">Skills</legend>
                  <div className="flex flex-wrap gap-2">
                    {skills.map((s) => (
                      <label key={s} className="cursor-pointer">
                        <input type="checkbox" name="skills" value={s} defaultChecked={profile.skills.includes(s)} className="peer sr-only" />
                        <span className="block rounded-full border border-navy/15 px-4 py-2 text-sm font-semibold peer-checked:border-navy peer-checked:bg-navy peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-red">{s}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
              </Card>
            </SaveForm>
          )}
          {section === "Hub preferences" && (
            <Card title="Teams and mentoring" text="These save as soon as you switch them.">
              <div className="divide-y divide-line">
                <Toggle label="Looking for a project team" text="Team leads can invite you." checked={profile.lookingForTeam} onChange={(lookingForTeam) => update({ lookingForTeam })} />
                <Toggle label="Open to mentoring others" text="Newer members can ask you for help." checked={profile.openToMentor} onChange={(openToMentor) => update({ openToMentor })} />
              </div>
            </Card>
          )}

          {section === "Notifications" && (
            <Card title="Notifications" text="Choose what the Hub tells you about. Nothing is sent until email is connected.">
              <div className="divide-y divide-line">
                <Toggle label="New events" text="Workshops, meetups and demo days." checked={profile.emailEvents} onChange={(emailEvents) => update({ emailEvents })} />
                <Toggle label="Project updates" text="Activity on projects you have joined." checked={profile.emailProjects} onChange={(emailProjects) => update({ emailProjects })} />
                <Toggle label="New recordings" text="When a session is added to the library." checked={profile.emailSessions} onChange={(emailSessions) => update({ emailSessions })} />
                <Toggle label="Event reminders" text="A day before anything you RSVP to." checked={profile.reminders} onChange={(reminders) => update({ reminders })} />
              </div>
            </Card>
          )}

          {section === "Privacy" && (
            <Card title="Privacy" text="Control what other members can see.">
              <div className="divide-y divide-line">
                <Toggle label="Show me in the member directory" text="Your name and track are listed." checked={profile.showInDirectory} onChange={(showInDirectory) => update({ showInDirectory })} />
                <Toggle label="Show my email" text="Members can contact you directly." checked={profile.showEmail} onChange={(showEmail) => update({ showEmail })} />
                <Toggle label="Show my links" text="GitHub, LinkedIn and portfolio." checked={profile.showLinks} onChange={(showLinks) => update({ showLinks })} />
              </div>
            </Card>
          )}

          {section === "Account" && (
            <>
              <Card title="Password" text="Use at least 8 characters.">
                <form onSubmit={changePassword} className="max-w-md space-y-5">
                  <Field label="Current password" type="password" name="current" autoComplete="current-password" required />
                  <Field label="New password" type="password" name="next" autoComplete="new-password" minLength={8} required />
                  <Field label="Confirm new password" type="password" name="confirm" autoComplete="new-password" minLength={8} required />
                  <button className={btn.navy}>Update password</button>
                  <p role="status" className="text-sm text-slate">{passwordMessage}</p>
                </form>
              </Card>
              <Card title="Clear my data" text="Removes the profile, photo, RSVPs and joined projects saved in this browser.">
                <button
                  type="button"
                  className={btn.red}
                  onClick={() => {
                    if (!confirm("Clear everything saved for this demo account in this browser? This cannot be undone.")) return;
                    ["profile", "rsvps", "projects", "notifications-read"].forEach((k) => localStorage.removeItem(`mih:${k}`));
                    location.reload();
                  }}
                >
                  Clear my data
                </button>
              </Card>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

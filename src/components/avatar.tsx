import { initials } from "@/lib/profile";

export default function Avatar({ name, photo, className }: { name: string; photo: string; className: string }) {
  return (
    <span className={`grid shrink-0 place-items-center overflow-hidden rounded-full bg-navy font-bold text-white ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {photo ? <img src={photo} alt="" className="size-full object-cover" /> : initials(name)}
    </span>
  );
}

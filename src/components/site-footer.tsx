import Link from "next/link";
import Logo from "./logo";
import { container } from "./ui";

const columns = {
  Explore: [["Events", "/events"], ["Projects", "/projects"], ["Calendar", "/calendar"], ["Recorded sessions", "/sessions"]],
  Legal: [["Privacy Policy", "/privacy"], ["Terms and Conditions", "/terms"], ["Cookie Policy", "/cookies"]],
  University: [["miva.edu.ng", "https://miva.edu.ng/"]],
};

export default function SiteFooter() {
  return (
    <footer className="bg-navy-deep text-white">
      <div className={`${container} grid gap-12 py-20 sm:grid-cols-3 lg:grid-cols-12`}>
        <div className="sm:col-span-3 lg:col-span-6">
          <Logo light />
          <p className="mt-6 max-w-sm leading-relaxed text-white/65">The technical build team at Miva Open University. We learn, build and ship together.</p>
        </div>
        {Object.entries(columns).map(([title, links]) => (
          <div key={title} className="lg:col-span-2">
            <p className="text-sm text-white/50">{title}</p>
            <ul className="mt-5 space-y-3.5">
              {links.map(([label, href]) => (
                <li key={label}>
                  <Link href={href} className="text-[15px] font-medium hover:text-tan">{label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className={container}>
        <p className="border-t border-white/10 py-6 text-sm text-white/50">© Miva Innovation Hub · Miva Open University · Demo content and stock photos in this preview</p>
      </div>
    </footer>
  );
}

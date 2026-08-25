import { BRAND, whatsappLink } from "@/data/studyforge";
import { Logo } from "./Logo";

const links = [
  { label: "Home", href: "#home" },
  { label: "Demo Notes", href: "#demo-notes" },
  { label: "Subjects", href: "#subjects" },
  { label: "Request Notes", href: "#how-it-works" },
  { label: "FAQ", href: "#faq" },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-card pb-28 sm:pb-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 sm:px-6 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="text-lg font-extrabold tracking-tight">{BRAND.name}</p>
          <p className="font-hand text-xl text-muted-foreground">{BRAND.tagline}</p>
          <p className="mt-2 text-[0.7rem] font-semibold tracking-[0.16em] text-muted-foreground uppercase">
            by {BRAND.parent}
          </p>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="transition-colors hover:text-primary">
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-whatsapp transition-opacity hover:opacity-80"
              >
                WhatsApp
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <div className="border-t border-border">
        <p className="mx-auto max-w-6xl px-4 py-5 text-xs text-muted-foreground sm:px-6">
          © 2026 {BRAND.name}. Built for students.
        </p>
      </div>
    </footer>
  );
}

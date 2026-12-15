import { navLinks, profile } from "@/data/profile";
import Button from "@/components/ui/Button";

export default function Navbar() {
  return (
    <header className="sticky top-4 z-50 flex justify-center px-4">
      <nav className="flex w-full max-w-3xl items-center justify-between rounded-2xl border border-zinc-200 bg-white/90 py-2 pl-3 pr-2 shadow-sm backdrop-blur">
        <a href="#home" className="flex items-center gap-2.5">
          <span className="flex size-9 items-center justify-center rounded-lg bg-accent text-sm font-bold text-white">
            {profile.initials}
          </span>
          <span className="text-lg font-semibold tracking-tight">{profile.name}</span>
        </a>

        <div className="flex items-center gap-1">
          <ul className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-lg px-3 py-2 text-zinc-600 transition-colors hover:text-zinc-900"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <Button href="#contact" variant="secondary" className="ml-2 py-2">
            Contact
          </Button>
        </div>
      </nav>
    </header>
  );
}

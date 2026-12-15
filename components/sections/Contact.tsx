import type { IconType } from "react-icons";
import { FiArrowUpRight, FiDownload, FiMail, FiMapPin, FiSend } from "react-icons/fi";
import { SiGithub } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import { profile } from "@/data/profile";
import CopyEmail from "@/components/ui/CopyEmail";

interface ContactLink {
  label: string;
  value: string;
  href: string;
  icon: IconType;
  external?: boolean;
  download?: boolean;
}

const links: ContactLink[] = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: FiMail },
  {
    label: "LinkedIn",
    value: profile.linkedin.replace(/^https:\/\/(www\.)?/, ""),
    href: profile.linkedin,
    icon: FaLinkedin,
    external: true,
  },
  {
    label: "GitHub",
    value: profile.github.replace(/^https:\/\//, ""),
    href: profile.github,
    icon: SiGithub,
    external: true,
  },
  { label: "Resume", value: "Download my CV (PDF)", href: profile.cv, icon: FiDownload, download: true },
];

export default function Contact() {
  return (
    <section id="contact" className="pt-8">
      <div className="relative overflow-hidden rounded-3xl bg-zinc-950 p-6 text-white md:p-12">
        {/* Accent glow */}
        <div className="pointer-events-none absolute -right-32 -top-32 size-96 rounded-full bg-accent/30 blur-3xl" />

        <div className="relative flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
          {/* Left: pitch */}
          <div className="flex max-w-lg flex-col gap-6">
            <span className="text-sm font-medium uppercase tracking-widest text-accent">Contact</span>
            <h2 className="text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
              Let&apos;s build something together
            </h2>
            <p className="text-lg leading-relaxed text-zinc-400">
              Looking for a full-stack developer for your team or your next project? Send me a message and I&apos;ll
              get back to you.
            </p>

            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-zinc-400">
              <span className="inline-flex items-center gap-1.5">
                <FiMapPin /> {profile.location}
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="size-2 rounded-full bg-emerald-500" />
                {profile.availability}
              </span>
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
              >
                <FiSend /> Send me an email
              </a>
              <CopyEmail email={profile.email} />
            </div>
          </div>

          {/* Right: links */}
          <ul className="flex w-full flex-col gap-3 lg:max-w-md">
            {links.map(({ label, value, href, icon: Icon, external, download }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                  {...(download && { download: true })}
                  className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition-colors hover:border-white/20 hover:bg-white/10"
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-xl">
                    <Icon />
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="text-xs text-zinc-400">{label}</span>
                    <span className="truncate font-medium">{value}</span>
                  </span>
                  <FiArrowUpRight className="shrink-0 text-zinc-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

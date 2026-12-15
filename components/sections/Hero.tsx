import type { CSSProperties } from "react";
import Image from "next/image";
import { FiArrowRight, FiDownload, FiSend } from "react-icons/fi";
import { profile } from "@/data/profile";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

// Stagger helper for the .reveal entrance animation (see globals.css)
const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

export default function Hero() {
  return (
    <section id="home" className="flex flex-col gap-6 md:flex-row">
      {/* Left: photo card */}
      <Card className="flex flex-col gap-4 md:w-[360px] md:shrink-0">
        <div
          style={delay(0)}
          className="reveal relative aspect-square overflow-hidden rounded-2xl bg-zinc-100 md:aspect-auto md:min-h-72 md:flex-1"
        >
          <Image
            src={profile.photo}
            alt={`Photo of ${profile.name}`}
            fill
            priority
            sizes="(min-width: 768px) 320px, 100vw"
            className="object-cover"
          />
        </div>
        <div style={delay(150)} className="reveal flex items-center justify-between gap-4">
          <div className="flex flex-col">
            <h2 className="text-2xl font-medium tracking-tight">{profile.name}</h2>
            <p className="text-zinc-500">{profile.role}</p>
          </div>
          <a
            href={`mailto:${profile.email}`}
            aria-label={`Email ${profile.name}`}
            className="flex size-14 items-center justify-center rounded-full border border-zinc-200 bg-white text-xl text-zinc-700 shadow-sm transition-colors hover:text-accent"
          >
            <FiSend />
          </a>
        </div>
      </Card>

      {/* Right: intro card */}
      <Card className="flex flex-1 flex-col justify-center gap-6 bg-gradient-to-b from-white to-zinc-50 p-6 md:p-8">
        {profile.openToWork && (
          <Badge href="#contact" dot className="reveal" style={delay(100)}>
            Open to new opportunities
            <FiArrowRight className="text-zinc-500" />
          </Badge>
        )}

        <h1 className="flex flex-col gap-2 text-4xl font-semibold leading-tight tracking-tight lg:text-6xl">
          <span className="reveal" style={delay(250)}>
            Hi, I&apos;m{" "}
            <span className="relative mx-1 inline-block size-12 overflow-hidden rounded-2xl border-2 border-white align-middle shadow-md lg:size-16">
              <Image src={profile.photo} alt="" fill sizes="64px" className="object-cover" />
            </span>{" "}
            {profile.name}
          </span>
          <span className="reveal" style={delay(400)}>
            I&apos;m a <span className="text-accent">{profile.role}</span>
          </span>
          <span className="reveal" style={delay(550)}>
            {profile.tagline}
          </span>
        </h1>

        <p style={delay(700)} className="reveal max-w-xl text-lg leading-relaxed text-zinc-600">
          {profile.bio}
        </p>

        <div style={delay(850)} className="reveal flex flex-wrap gap-3">
          <Button href="#projects">
            View Projects
            <span className="flex size-6 items-center justify-center rounded-md border border-white/30">
              <FiArrowRight />
            </span>
          </Button>
          <Button href={profile.cv} variant="secondary" download>
            <FiDownload />
            Download CV
          </Button>
        </div>
      </Card>
    </section>
  );
}

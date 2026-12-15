import type { CSSProperties } from "react";
import Image from "next/image";
import { FiArrowUpRight, FiClock } from "react-icons/fi";
import { SiGithub } from "react-icons/si";
import type { IProject } from "@/types";
import { techIcons } from "@/data/stack";
import Card from "@/components/ui/Card";
import TechChips from "@/components/ui/TechChips";

const kindLabel: Record<IProject["kind"], string> = {
  backend: "Backend",
  frontend: "Frontend",
  fullstack: "Full stack",
};

export default function ProjectCard({ project }: { project: IProject }) {
  const main = techIcons[project.mainTech];
  const MainIcon = main?.icon;
  // Black brand colors (Next.js) would be invisible on the dark panel: glow white instead
  const glow = !main || main.color === "#000000" ? "#a1a1aa" : main.color;

  return (
    <Card className="group flex flex-col gap-4 p-3 transition-shadow hover:shadow-lg">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 px-2 pt-1">
        <h3 className="text-lg font-medium tracking-tight">{project.title}</h3>
        <span className="text-sm text-zinc-400">/{project.year}</span>
      </div>

      {/* Visual: screenshot if provided, otherwise a panel tinted with the main tech's color */}
      <div
        style={{ "--brand": glow } as CSSProperties}
        className="relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-2xl bg-zinc-950"
      >
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.title} screenshot`}
            fill
            sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_60%,color-mix(in_oklab,var(--brand)_45%,transparent),transparent_65%)]" />
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:28px_28px]" />
            {MainIcon && (
              <MainIcon className="relative size-20 text-white drop-shadow-[0_0_30px_var(--brand)] transition-transform duration-500 group-hover:scale-110" />
            )}
          </>
        )}

        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-zinc-800 backdrop-blur">
          {kindLabel[project.kind]}
        </span>
        {project.inProgress && (
          <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-3 py-1 text-xs font-medium text-zinc-900">
            <FiClock /> In progress
          </span>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col gap-4 px-2 pb-2">
        <p className="text-sm leading-relaxed text-zinc-600">{project.description}</p>

        <TechChips names={project.stack} />

        {/* Links open in a new tab */}
        <div className="mt-auto flex flex-wrap gap-2 pt-1">
          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700"
            >
              <SiGithub /> View code <FiArrowUpRight />
            </a>
          ) : (
            <span className="inline-flex cursor-not-allowed items-center gap-2 rounded-xl border border-dashed border-zinc-300 px-4 py-2 text-sm text-zinc-400">
              <SiGithub /> Code coming soon
            </span>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-50"
            >
              Live demo <FiArrowUpRight />
            </a>
          )}
        </div>
      </div>
    </Card>
  );
}

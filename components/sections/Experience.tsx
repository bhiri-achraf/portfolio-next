import { FiChevronDown, FiMapPin } from "react-icons/fi";
import { experience, stats } from "@/data/experience";
import Card from "@/components/ui/Card";
import TechChips from "@/components/ui/TechChips";

const VISIBLE = 3; // highlights shown before "Show more"

export default function Experience() {
  return (
    <section id="experience" className="flex flex-col gap-10 pt-8">
      <div className="flex flex-col items-center gap-3 text-center">
        <span className="text-sm font-medium uppercase tracking-widest text-accent">Career</span>
        <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">Experience</h2>
      </div>

      {/* Key numbers */}
      <ul className="grid grid-cols-3 gap-3 md:gap-6">
        {stats.map((stat) => (
          <li key={stat.label}>
            <Card className="flex flex-col items-center gap-1 text-center">
              <span className="text-3xl font-semibold tracking-tight md:text-4xl">{stat.value}</span>
              <span className="text-xs text-zinc-500 md:text-sm">{stat.label}</span>
            </Card>
          </li>
        ))}
      </ul>

      {/* Timeline */}
      <ol className="relative flex flex-col gap-6 border-l border-zinc-200 pl-6 md:ml-3 md:pl-10">
        {experience.map((job) => {
          const current = !job.end;
          const shown = job.highlights.slice(0, VISIBLE);
          const hidden = job.highlights.slice(VISIBLE);

          return (
            <li key={`${job.company}-${job.start}`} className="relative">
              {/* Dot on the line */}
              <span
                className={`absolute -left-[31px] top-7 flex size-3.5 items-center justify-center rounded-full ring-4 ring-background md:-left-[47px] ${
                  current ? "bg-emerald-500" : "bg-zinc-300"
                }`}
              >
                {current && <span className="absolute size-full animate-ping rounded-full bg-emerald-400 opacity-60" />}
              </span>

              <Card className="flex flex-col gap-4 p-6">
                {/* Header */}
                <div className="flex flex-col gap-1 md:flex-row md:items-start md:justify-between md:gap-6">
                  <div className="flex flex-col gap-1">
                    <h3 className="text-xl font-medium tracking-tight">
                      {job.role} <span className="text-zinc-400">·</span>{" "}
                      <span className="text-accent">{job.company}</span>
                    </h3>
                    <p className="inline-flex items-center gap-1 text-sm text-zinc-500">
                      <FiMapPin className="size-3.5" /> {job.location}
                    </p>
                    {job.context && <p className="text-sm text-zinc-500">{job.context}</p>}
                  </div>
                  <div className="flex shrink-0 items-center gap-2 text-sm text-zinc-500">
                    {job.start} – {job.end ?? "Present"}
                    {current && (
                      <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
                        Current
                      </span>
                    )}
                  </div>
                </div>

                {/* Highlights */}
                <ul className="flex list-disc flex-col gap-2 pl-5 text-sm leading-relaxed text-zinc-600 marker:text-zinc-300">
                  {shown.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                {/* The rest: native <details>, works without JavaScript */}
                {hidden.length > 0 && (
                  <details className="group/more">
                    <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 text-sm font-medium text-zinc-700 hover:text-accent [&::-webkit-details-marker]:hidden">
                      <FiChevronDown className="transition-transform group-open/more:rotate-180" />
                      <span className="group-open/more:hidden">Show {hidden.length} more</span>
                      <span className="hidden group-open/more:inline">Show less</span>
                    </summary>
                    <ul className="mt-3 flex list-disc flex-col gap-2 pl-5 text-sm leading-relaxed text-zinc-600 marker:text-zinc-300">
                      {hidden.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </details>
                )}

                <TechChips names={job.stack} />
              </Card>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

import { techIcons } from "@/data/stack";

/** Row of small tech pills; shows the logo when the name exists in techIcons */
export default function TechChips({ names }: { names: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {names.map((name) => {
        const tech = techIcons[name];
        const Icon = tech?.icon;
        return (
          <li
            key={name}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-xs text-zinc-700"
          >
            {Icon && <Icon style={{ color: tech.color }} className="size-3.5" />}
            {name}
          </li>
        );
      })}
    </ul>
  );
}

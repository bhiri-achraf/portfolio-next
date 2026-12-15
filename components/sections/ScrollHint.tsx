import { PiMouseSimple } from "react-icons/pi";

export default function ScrollHint() {
  return (
    <a
      href="#projects"
      className="hidden items-center gap-6 self-center text-sm text-zinc-600 transition-colors hover:text-zinc-900 md:flex"
    >
      <span>Scroll down</span>
      <span className="h-px w-40 bg-gradient-to-r from-transparent to-zinc-300" />
      <PiMouseSimple className="size-6 animate-bounce text-zinc-400" />
      <span className="h-px w-40 bg-gradient-to-l from-transparent to-zinc-300" />
      <span>to see projects</span>
    </a>
  );
}

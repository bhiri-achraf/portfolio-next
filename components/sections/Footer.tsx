import { FiArrowUp } from "react-icons/fi";
import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 border-t border-zinc-200 px-4 py-8 text-sm text-zinc-500 md:flex-row">
      <p>
        © {new Date().getFullYear()} {profile.name}. Built with Next.js and Tailwind CSS.
      </p>
      <a href="#home" className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-900">
        Back to top <FiArrowUp />
      </a>
    </footer>
  );
}

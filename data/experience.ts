import type { IExperience, IStat } from "@/types";

// Source: Achraf_Bhiri_CV_FullStack.pdf. Keep both in sync.
export const experience: IExperience[] = [
  {
    role: "Frontend Developer (Angular)",
    company: "Acro Companion",
    start: "Sep 2025",
    location: "Remote, Belgium",
    context: "Real-time competition management platform for gymnastics",
    stack: ["Angular", "RxJS", "TypeScript", "Firebase", "Playwright", "Vitest"],
    highlights: [
      "Own the live scoring screen, the platform's core module: a real-time Angular view (signals, zoneless, RxJS) shown on venue displays and broadcast overlays. About 260 pull requests in 13 months.",
      "Replaced DOM-based text fitting with canvas measurement: forced reflows down from 191 to 20 and fitting time from 226.7 ms to 1.6 ms on a ranking view.",
      "Cut the Display Controller's opening time from 2.8 s to about 1.2 s by lazy-loading a hidden tab, and added multi-screen sending and two-panel zones.",
      "Built the reactive view pipeline: score approvals, operator overrides and display loops merged into one RxJS stream, fixing flicker and frozen screens at the source.",
      "Built the battle view, an animated head-to-head between a new score and the current leader, with ranking rules per discipline.",
      "Built display loops that switch automatically with the moment of the competition, including the data migration for existing screens.",
      "Made the scoring screen work without login through public read rules, proven by 13 logged-out end-to-end suites.",
      "Built the scoring dashboard from scratch (AG Grid, master-detail) and print tracking for official results.",
      "Wrote Playwright and Vitest regression tests for bug fixes, each proven to fail without the fix, and stabilised flaky suites.",
      "Provide remote support during live weekend competitions, including same-day production fixes.",
    ],
  },
  {
    role: "Full-Stack Developer",
    company: "Diva Software",
    start: "Sep 2024",
    end: "Sep 2025",
    location: "Tunisia",
    stack: ["Angular", "Next.js", "NestJS", "npm"],
    highlights: [
      "Built and maintained full-stack web applications with Angular and Next.js frontends and NestJS APIs.",
      "Created and published reusable packages to npm, shared across projects.",
      "Automated package releases, replacing manual publishing steps.",
    ],
  },
  {
    role: "Full-Stack Developer",
    company: "C2I Training",
    start: "Aug 2023",
    end: "Aug 2024",
    location: "Tunisia",
    stack: ["Angular", "Next.js", "NestJS", "MQTT", "ESP32"],
    highlights: [
      "Built a full-stack application connected to an industrial device, sending SMS alerts and placing automated phone calls.",
      "Implemented real-time communication with an ESP32 microcontroller over MQTT.",
      "Built a dashboard that tracks moving trolleys in a warehouse from beacon sensor data.",
    ],
  },
  {
    role: "Full-Stack Developer",
    company: "Vaerdia Software",
    start: "Apr 2022",
    end: "Aug 2023",
    location: "Tunisia",
    stack: ["Angular", "React", "Python"],
    highlights: [
      "Built a PDF text-extraction system and integrated it into a multi-step form.",
      "Developed the frontend interfaces of two CRM platforms in Angular and React.",
    ],
  },
  {
    role: "Full-Stack Developer",
    company: "ETC",
    start: "Dec 2020",
    end: "Dec 2021",
    location: "Tunisia",
    stack: ["Angular", "Python", "Flask", "AWS"],
    highlights: [
      "Developed responsive Angular components for enterprise apps: a hospital management system, an import/export CRM and a loan-consolidation platform.",
      "Helped build a PDF readability check that sends unreadable documents to AWS Textract through S3 for OCR.",
      "Wrote Python scripts to parse and extract structured data from OCR output.",
    ],
  },
];

export const stats: IStat[] = [
  { value: "5+", label: "Years of experience" },
  { value: "5", label: "Companies" },
  { value: "260+", label: "PRs at Acro Companion" },
];

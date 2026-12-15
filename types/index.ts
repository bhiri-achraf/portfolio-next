import type { IconType } from "react-icons";

export interface IProfile {
  name: string;
  firstName: string;
  initials: string;
  role: string;
  /** Short headline line under the role, e.g. "Building Web Apps" */
  tagline: string;
  bio: string;
  photo: string;
  email: string;
  linkedin: string;
  github: string;
  cv: string;
  /** e.g. "Sousse, Tunisia" */
  location: string;
  availability: string;
  openToWork: boolean;
}

export interface IStackItem {
  name: string;
  icon: IconType;
  /** Brand color, shown on hover */
  color: string;
}

export type ProjectKind = "backend" | "frontend" | "fullstack";

export interface IProject {
  title: string;
  description: string;
  year: number;
  kind: ProjectKind;
  /** The tech shown big on the card's visual panel (a key of techIcons) */
  mainTech: string;
  /** Tech names; an icon is shown when the name exists in techIcons (data/stack.ts) */
  stack: string[];
  /** Screenshot, optional: a styled panel is shown when missing */
  image?: string;
  repoUrl?: string;
  liveUrl?: string;
  inProgress?: boolean;
}

export interface IExperience {
  role: string;
  company: string;
  /** e.g. "Sep 2025" */
  start: string;
  /** Omit for the current job */
  end?: string;
  location: string;
  /** One line about the company or product */
  context?: string;
  stack: string[];
  /** The first 3 are always shown, the rest behind "Show more" */
  highlights: string[];
}

export interface IStat {
  value: string;
  label: string;
}

export interface INavLink {
  label: string;
  href: string;
}

import type { INavLink, IProfile } from "@/types";

export const profile: IProfile = {
  name: "Achraf Bhiri",
  firstName: "Achraf",
  initials: "AB",
  role: "Full Stack Developer",
  tagline: "Building Web Apps",
  bio: "5 years building Angular and Node.js applications, from real-time competition screens on live broadcasts to e-commerce APIs in Spring Boot. I care about fast, reliable interfaces and clean backends.",
  photo: "/images/profile.jpg",
  email: "bhiri22@gmail.com",
  linkedin: "https://www.linkedin.com/in/achraf-bhiri-04b15b204",
  github: "https://github.com/bhiri-achraf",
  cv: "/cv/Achraf_Bhiri_CV_FullStack.pdf",
  location: "Sousse, Tunisia",
  availability: "Open to relocation or remote",
  openToWork: true,
};

export const navLinks: INavLink[] = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
];

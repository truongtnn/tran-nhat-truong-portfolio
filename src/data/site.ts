export const profile = {
  name: "Tran Nhat Truong",
  title: "Frontend Developer",
  email: "tnt040519@gmail.com",
  phoneDisplay: "0784 318 938",
  phoneHref: "tel:+84784318938",
  location: "Go Vap, Ho Chi Minh City",
  github: "https://github.com/truongtnn",
  githubLabel: "github.com/truongtnn",
  linkedin: "https://www.linkedin.com/in/tr%E1%BA%A7n-nh%E1%BA%ADt-tr%C6%B0%E1%BB%9Dng-61488b337/",
  linkedinLabel: "linkedin.com/in/trannhattruong",
  birthday: "19 May 2004",
  education: "FPT Education · GPA 3.15 / 4.0",
  english: "TOEIC 550, targeting 700",
} as const;

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
] as const;

export const contactLinks = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    external: false,
  },
  {
    label: "Phone",
    value: profile.phoneDisplay,
    href: profile.phoneHref,
    external: false,
  },
  {
    label: "GitHub",
    value: profile.githubLabel,
    href: profile.github,
    external: true,
  },
  {
    label: "LinkedIn",
    value: profile.linkedinLabel,
    href: profile.linkedin,
    external: true,
  },
] as const;

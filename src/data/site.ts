export const site = {
  name: "Abdul Basit",
  title: "Abdul Basit | AI/ML Engineer, Data Engineer & AI Automation Specialist",
  description:
    "Explore Abdul Basit's engineering portfolio featuring AI and machine learning systems, data engineering pipelines, intelligent automation, predictive analytics, supply chain optimization, and production-oriented software projects.",
  /** Change this to your custom domain once it is connected. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://abdul-basit-portfolio.vercel.app",
  role: "AI Automation Engineer",
  roles: ["AI/ML Engineer", "Data Engineer", "AI Automation Engineer"],
  location: "Islamabad, Pakistan",
  availability: "Open to remote roles and relocation",
  email: "abdulbasit2601181@gmail.com",
  links: {
    github: "https://github.com/comp3ngrBasit",
    linkedin: "https://www.linkedin.com/in/basit26",
    upwork: "https://www.upwork.com/freelancers/~013f6ffa1df8abb18e",
    fiverr: "https://www.fiverr.com/s/NeddWrR",
  },
} as const;

export const nav = [
  { href: "/projects/", label: "Projects" },
  { href: "/experience/", label: "Experience" },
  { href: "/skills/", label: "Skills" },
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Contact" },
] as const;

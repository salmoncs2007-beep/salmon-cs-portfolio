import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Brain,
  Code2,
  Download,
  GraduationCap,
  Linkedin,
  Mail,
  Menu,
  Play,
  Sparkles,
  Terminal,
  Video,
  Wrench,
  X,
} from "lucide-react";
import portraitUrl from "./portrait.jpg?url";

import deliveryUrl from "./delivery_person.mp4?url";
import schoolboyUrl from "./schoolboy.mp4?url";

const EMAIL = "salmoncs2007@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/salmon-cs-18409643a";
const NAV_ITEMS = ["About", "Skills", "Projects", "Education", "Contact"];

const SKILLS = [
  { icon: Terminal, title: "Programming", items: ["Python"] },
  { icon: Brain, title: "Artificial Intelligence", items: ["Applied AI", "Computer Vision", "OpenCV"] },
  { icon: Code2, title: "Web Development", items: ["HTML", "CSS", "JavaScript"] },
  { icon: Wrench, title: "Tools", items: ["VS Code", "Git", "GitHub"] },
  { icon: Sparkles, title: "Creative Technology", items: ["AI Content Creation", "Digital Marketing"] },
];

const PROJECTS = [
  {
    number: "01",
    title: "Delivery Person Video",
    category: "AI Video Creation",
    tool: "Google Flow",
    video: deliveryUrl,
    description:
      "Created an AI-generated video depicting a delivery person, incorporating a face-based representation of myself.",
  },
  {
    number: "02",
    title: "Animated Schoolboy Video",
    category: "AI Animation",
    tool: "Google Flow",
    video: schoolboyUrl,
    description: "Created an animated video featuring a schoolboy character using Google Flow.",
  },
];

const EDUCATION = [
  {
    title: "AI Full Stack Engineering",
    institution: "Invendo AI Academy",
    detail: "Current learning journey",
    current: true,
  },
  {
    title: "Higher Secondary Certificate",
    institution: "Bioscience",
    detail: "2023–2025",
    current: false,
  },
];

function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20 md:py-24">
      <div className="mb-10 max-w-2xl">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary">{eyebrow}</p>
        <h2 className="text-3xl font-bold leading-tight tracking-tight md:text-4xl">{title}</h2>
      </div>
      {children}
    </section>
  );
}

function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b bg-background">
      <nav aria-label="Main navigation" className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#home" className="font-display text-lg font-extrabold tracking-tight" aria-label="SALMON.CS home">
          SALMON<span className="text-primary">.</span>CS
        </a>
        <div className="hidden items-center gap-7 lg:flex">
          {NAV_ITEMS.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              {item}
            </a>
          ))}
          <a href="#contact" className="rounded-lg border px-4 py-2 text-sm font-semibold transition-colors hover:border-primary hover:text-primary">
            Get in touch
          </a>
        </div>
        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
          className="rounded-lg border p-2 lg:hidden"
        >
          {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>
      {menuOpen && (
        <div id="mobile-navigation" className="border-t px-6 py-3 lg:hidden">
          <nav aria-label="Mobile navigation" className="mx-auto flex max-w-6xl flex-col">
            {NAV_ITEMS.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className="border-b py-3 text-sm font-medium last:border-0"
              >
                {item}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:py-20 lg:min-h-[calc(100svh-73px)] lg:grid-cols-[minmax(0,1.15fr)_minmax(280px,0.75fr)] lg:gap-16">
      <div className="max-w-2xl">
        <div className="mb-7 inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium text-muted-foreground">
          <span aria-hidden="true" className="size-2 rounded-full bg-primary" />
          Open to Opportunities
        </div>
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-muted-foreground">HELLO, I'M SALMON CS</p>
        <h1 className="max-w-2xl text-5xl font-extrabold leading-[1.04] tracking-[-0.045em] sm:text-6xl">
          Building Intelligent Solutions Through AI &amp; Code.
        </h1>
        <p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground md:text-lg md:leading-8">
          I'm an aspiring AI and software developer passionate about Applied AI, Python, computer vision, and web development. I enjoy exploring new technologies, building practical projects, and transforming ideas into useful digital solutions.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90">
            Explore My Projects <ArrowDown className="size-4" />
          </a>
          <a href={"https://screenshot-to-webpage-820.lovable.app/__l5e/assets-v1/577cbe40-267a-4e70-979e-bbef8d37ad47/salmon_cs_resume.pdf"} download="Salmon_CS_Resume.pdf" className="inline-flex items-center gap-2 rounded-lg border px-5 py-3 text-sm font-semibold transition-colors hover:border-primary hover:text-primary">
            Download Resume <Download className="size-4" />
          </a>
        </div>
      </div>
      <figure className="mx-auto w-full max-w-[390px] lg:max-w-none">
        <div className="overflow-hidden rounded-2xl border bg-card">
          <img
            src={portraitUrl}
            alt="Portrait of Salmon CS"
            width={1086}
            height={1448}
            fetchPriority="high"
            className="aspect-[4/5] w-full object-cover object-center"
          />
        </div>
      </figure>
    </section>
  );
}

function About() {
  return (
    <Section id="about" eyebrow="About" title="A Little About Me">
      <div className="grid gap-8 border-t pt-7 md:grid-cols-[0.7fr_1.3fr] md:gap-16">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-muted-foreground">Curious by nature. Building toward Applied AI.</p>
        <p className="text-lg leading-8 text-muted-foreground">
          I'm a technology enthusiast focused on building practical skills in Artificial Intelligence and software development. Currently developing my knowledge in Python, AI, computer vision, and modern web technologies. My goal is to create meaningful solutions while continuously improving my technical abilities.
        </p>
      </div>
    </Section>
  );
}

function Skills() {
  return (
    <Section id="skills" eyebrow="Skills & Technologies" title="What I'm learning and using">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SKILLS.map((skill) => {
          const Icon = skill.icon;
          return (
            <article key={skill.title} className="rounded-xl border bg-card p-5">
              <div className="mb-5 flex items-center gap-3">
                <Icon aria-hidden="true" className="size-5 text-primary" />
                <h3 className="font-semibold">{skill.title}</h3>
              </div>
              <ul className="flex flex-wrap gap-2">
                {skill.items.map((item) => (
                  <li key={item} className="rounded-md bg-secondary px-2.5 py-1.5 text-sm text-secondary-foreground">{item}</li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </Section>
  );
}

function ProjectCard({ project, onOpen }: { project: (typeof PROJECTS)[number]; onOpen: () => void }) {
  return (
    <article className="overflow-hidden rounded-2xl border bg-card">
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Watch ${project.title}`}
        className="group relative flex aspect-[16/9] w-full flex-col items-center justify-center gap-3 border-b bg-secondary text-secondary-foreground transition-colors hover:bg-accent"
      >
        <span className="rounded-full border bg-background p-4 text-primary transition-transform group-hover:scale-105">
          <Play aria-hidden="true" className="size-5 fill-current" />
        </span>
        <span className="text-xs font-semibold uppercase tracking-[0.14em]">Watch project video</span>
        <span className="absolute left-4 top-4 rounded-md border bg-background px-2.5 py-1 text-xs font-medium">{project.category}</span>
      </button>
      <div className="p-5 md:p-6">
        <div className="mb-3 flex items-start justify-between gap-4">
          <div>
            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-primary">Project {project.number}</p>
            <h3 className="text-xl font-bold tracking-tight">{project.title}</h3>
          </div>
          <Video aria-hidden="true" className="mt-1 size-5 shrink-0 text-muted-foreground" />
        </div>
        <p className="text-sm leading-6 text-muted-foreground">{project.description}</p>
        <p className="mt-4 border-t pt-4 text-sm text-muted-foreground">
          Tool: <span className="font-medium text-foreground">{project.tool}</span>
        </p>
      </div>
    </article>
  );
}

function Projects() {
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const project = selectedProject === null ? null : PROJECTS[selectedProject];

  useEffect(() => {
    if (selectedProject === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject]);

  return (
    <Section id="projects" eyebrow="Selected Work" title="Things I've Been Building">
      <div className="grid gap-5 md:grid-cols-2">
        {PROJECTS.map((item, index) => (
          <ProjectCard key={item.number} project={item} onOpen={() => setSelectedProject(index)} />
        ))}
      </div>
      {project && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-dialog-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) setSelectedProject(null);
          }}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-background/90 p-4"
        >
          <div className="w-full max-w-4xl overflow-hidden rounded-2xl border bg-card">
            <video src={project.video} controls autoPlay playsInline preload="metadata" className="max-h-[65vh] w-full bg-background" />
            <div className="flex items-start justify-between gap-5 p-5 md:p-7">
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-primary">{project.category} · {project.tool}</p>
                <h3 id="project-dialog-title" className="text-xl font-bold">{project.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{project.description}</p>
              </div>
              <button
                type="button"
                autoFocus
                onClick={() => setSelectedProject(null)}
                aria-label="Close project video"
                className="shrink-0 rounded-lg border p-2 transition-colors hover:border-primary hover:text-primary"
              >
                <X className="size-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </Section>
  );
}

function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Learning, one step at a time">
      <div className="divide-y border-y">
        {EDUCATION.map((item) => (
          <article key={item.title} className="grid gap-3 py-6 sm:grid-cols-[auto_1fr_auto] sm:items-center sm:gap-5">
            <span className="flex size-10 items-center justify-center rounded-lg border text-primary">
              <GraduationCap aria-hidden="true" className="size-5" />
            </span>
            <div>
              <h3 className="font-semibold">{item.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{item.institution}</p>
            </div>
            <span className="w-fit rounded-md bg-secondary px-3 py-1.5 text-xs font-medium text-secondary-foreground">
              {item.current ? "In progress" : item.detail}
            </span>
          </article>
        ))}
      </div>
    </Section>
  );
}

function Contact() {
  const [error, setError] = useState("");
  const [messageReady, setMessageReady] = useState(false);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const subject = String(formData.get("subject") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    if (!name || !email || !subject || !message) {
      setError("Please fill in every field.");
      setMessageReady(false);
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError("Please enter a valid email address.");
      setMessageReady(false);
      return;
    }

    setError("");
    setMessageReady(true);
    const body = `${message}\n\n— ${name} (${email})`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const fieldClass = "w-full rounded-lg border bg-secondary px-4 py-3 text-sm outline-hidden transition-colors placeholder:text-muted-foreground focus:border-ring";

  return (
    <Section id="contact" eyebrow="Contact" title="Let's Build Something Together">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <p className="max-w-md leading-7 text-muted-foreground">
            I'm always interested in learning, collaborating, and exploring new opportunities in technology.
          </p>
          <div className="mt-7 space-y-3">
            <a href={`mailto:${EMAIL}`} className="flex w-fit items-center gap-3 text-sm transition-colors hover:text-primary">
              <Mail aria-hidden="true" className="size-4 text-primary" /> {EMAIL}
            </a>
            <a href={LINKEDIN} target="_blank" rel="noreferrer" className="flex w-fit items-center gap-3 text-sm transition-colors hover:text-primary">
              <Linkedin aria-hidden="true" className="size-4 text-primary" /> LinkedIn profile <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          </div>
        </div>

        <form onSubmit={submit} noValidate className="rounded-2xl border bg-card p-5 md:p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-2 text-sm font-medium">
              Your name
              <input name="name" autoComplete="name" placeholder="Name" maxLength={100} className={fieldClass} />
            </label>
            <label className="space-y-2 text-sm font-medium">
              Your email
              <input name="email" type="email" autoComplete="email" placeholder="you@example.com" maxLength={255} className={fieldClass} />
            </label>
          </div>
          <label className="mt-4 block space-y-2 text-sm font-medium">
            Subject
            <input name="subject" placeholder="What would you like to discuss?" maxLength={150} className={fieldClass} />
          </label>
          <label className="mt-4 block space-y-2 text-sm font-medium">
            Message
            <textarea name="message" rows={5} maxLength={2000} placeholder="Write your message..." className={`${fieldClass} resize-y`} />
          </label>
          {error && <p role="alert" className="mt-3 text-sm text-destructive">{error}</p>}
          {messageReady && !error && <p role="status" className="mt-3 text-sm text-muted-foreground">Your email app should open with the message ready. Press send there to deliver it.</p>}
          <button type="submit" className="mt-5 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90">
            Open email draft <ArrowUpRight className="size-4" />
          </button>
          <p className="mt-3 text-xs text-muted-foreground">This form opens your email app; it does not send a message from this website.</p>
        </form>
      </div>
    </Section>
  );
}

function Footer() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-6 py-7 sm:flex-row sm:items-center sm:justify-between">
        <a href="#home" className="font-display font-extrabold tracking-tight" aria-label="SALMON.CS home">
          SALMON<span className="text-primary">.</span>CS
        </a>
        <p className="text-sm text-muted-foreground">Learning, building, and growing toward Applied AI.</p>
        <a href={`mailto:${EMAIL}`} aria-label="Email Salmon CS" className="w-fit rounded-lg border p-2.5 text-muted-foreground transition-colors hover:border-primary hover:text-primary">
          <Mail aria-hidden="true" className="size-4" />
        </a>
      </div>
    </footer>
  );
}

export default function Index() {
  return (
    <div className="min-h-screen overflow-x-clip">
      <Navigation />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
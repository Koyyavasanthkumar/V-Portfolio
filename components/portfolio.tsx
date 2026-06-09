"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, KeyboardEvent, useEffect, useMemo, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import {
  CheckCircle2,
  ExternalLink,
  Menu,
  Send,
  X
} from "lucide-react";
import {
  contactLinks,
  navItems,
  profile,
  projects,
  qualifications,
  services,
  skills
} from "@/lib/data";

type Theme = "dark" | "light";

const sectionIds = navItems.map((item) => item.toLowerCase());

const fadeUp = {
  hidden: { opacity: 0, y: 34, filter: "blur(12px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" }
};

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12
    }
  }
};

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

const heroHighlightPattern =
  /(AI-powered solutions|real-world products|Next\.js|React|TypeScript|Node\.js|MongoDB|PostgreSQL|software engineering|AI integrations)/gi;

function highlightHeroStatement(text: string) {
  return text.split(heroHighlightPattern).map((part, index) => {
    if (part.match(heroHighlightPattern)) {
      return (
        <span key={`${part}-${index}`} className="keyword-highlight">
          {part}
        </span>
      );
    }

    return part;
  });
}

function CustomCursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 420, damping: 36, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 420, damping: 36, mass: 0.4 });
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const move = (event: PointerEvent) => {
      x.set(event.clientX - 28);
      y.set(event.clientY - 28);
    };
    const over = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      setHovering(Boolean(target?.closest("a, button, input, textarea, [data-cursor='magnetic']")));
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerover", over);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
    };
  }, [x, y]);

  return (
    <>
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[120] hidden h-20 w-20 rounded-full bg-sky_aqua/20 blur-xl lg:block"
        style={{ x: springX, y: springY, scale: hovering ? 1.6 : 1 }}
      />
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[121] hidden h-14 w-14 place-items-center rounded-full border border-sky_aqua/25 bg-white/80 text-[0.7rem] font-semibold text-deep_twilight shadow-glow backdrop-blur-xl lg:grid"
        style={{ x: springX, y: springY, scale: hovering ? 1.28 : 1 }}
      >
        VK
      </motion.div>
    </>
  );
}

function Navbar({
  theme,
  setTheme,
  active
}: {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  active: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed left-0 right-0 top-0 z-50 px-4 pt-4">
      <nav className="glass mx-auto flex min-h-16 w-full max-w-7xl items-center justify-between rounded-full px-4 text-sm text-deep_twilight">
        <Link href="#about" className="focus-ring flex min-w-max shrink-0 items-center gap-3 rounded-full font-semibold">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-white via-turquoise_surf to-french_blue text-deep_twilight shadow-glow">
            VK
          </span>
          <span className="whitespace-nowrap">Vasanth Kumar</span>
        </Link>
        <div className="ml-auto hidden items-center justify-end gap-1 lg:flex">
          {navItems.map((item) => {
            const id = item.toLowerCase();
            return (
              <Link
                key={item}
                href={`#${id}`}
                className={cn(
                  "focus-ring shrink-0 rounded-full px-4 py-2 transition hover:bg-white/10",
                  active === id && "bg-sky_aqua/15 text-deep_twilight shadow-glow"
                )}
              >
                {item}
              </Link>
            );
          })}
        </div>
        <div className="flex items-center gap-2">
          <button
            aria-label="Open menu"
            className="focus-ring grid h-10 w-10 place-items-center rounded-full border border-sky_aqua/20 bg-white/70 text-deep_twilight lg:hidden"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>
      {open ? (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass mx-auto mt-3 grid w-[min(92vw,420px)] gap-1 rounded-[1.5rem] p-3 lg:hidden"
        >
          {navItems.map((item) => (
            <Link
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className="focus-ring rounded-2xl px-4 py-3 text-deep_twilight hover:bg-sky_aqua/10"
            >
              {item}
            </Link>
          ))}
        </motion.div>
      ) : null}
    </header>
  );
}

function BackgroundEffects() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <motion.span
        className="absolute left-[8%] top-[16%] h-52 w-52 rounded-[32%_68%_60%_40%] bg-sky_aqua/20 blur-3xl"
        animate={{ y: [0, 40, 0], x: [0, 22, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.span
        className="absolute right-[6%] top-[38%] h-72 w-72 rounded-[58%_42%_38%_62%] bg-blue_green/18 blur-3xl"
        animate={{ y: [0, -34, 0], x: [0, -18, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(196,181,253,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(196,181,253,0.07)_1px,transparent_1px)] bg-[size:72px_72px]" />
      {Array.from({ length: 18 }).map((_, index) => (
        <motion.span
          key={index}
          className="absolute h-1 w-1 rounded-full bg-sky_aqua/35"
          style={{ left: `${(index * 37) % 100}%`, top: `${12 + ((index * 23) % 76)}%` }}
          animate={{ opacity: [0.18, 0.8, 0.18], y: [0, -18, 0] }}
          transition={{ duration: 4 + (index % 5), repeat: Infinity, delay: index * 0.2 }}
        />
      ))}
    </div>
  );
}

function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="mb-10"
    >
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-sky_aqua">{eyebrow}</p>
      <h2 className="max-w-3xl text-3xl font-semibold leading-tight text-deep_twilight sm:text-5xl">{title}</h2>
    </motion.div>
  );
}

function Hero() {
  return (
    <section
      id="about"
      className="section-shell relative z-10 min-h-[calc(100vh-24px)] pb-8 sm:pb-10"
    >
      <div className="grid min-h-[calc(100vh-24px)] items-center gap-8 pt-24 sm:pt-28 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        <div className="mx-auto max-w-3xl text-center lg:mx-0 lg:text-left">
          <h1 className="mb-5 max-w-full text-[2rem] font-semibold leading-[1.04] tracking-normal text-deep_twilight sm:text-5xl lg:text-6xl xl:text-7xl">
            <span className="inline-block whitespace-nowrap">Hi, I&apos;m {profile.name}</span>
            <span className="block whitespace-nowrap gradient-text">{profile.role}</span>
          </h1>
          <p className="mx-auto max-w-[42rem] break-words text-left text-base font-medium leading-7 text-frosted_blue sm:text-lg sm:leading-8 lg:mx-0 lg:max-w-[43rem] xl:text-xl xl:leading-9">
            {highlightHeroStatement(profile.heroStatement)}
          </p>
        </div>
        <div
          className="relative order-first mx-auto block w-full max-w-[220px] sm:max-w-[280px] lg:order-none lg:max-w-[390px] xl:max-w-[430px]"
        >
          <div className="absolute -inset-4 rounded-full bg-gradient-to-br from-white via-turquoise_surf/80 to-french_blue/50 blur-2xl" />
          <div className="glass relative aspect-square overflow-hidden rounded-full p-4">
            <Image
              src="/profile.png"
              alt="Portrait of Vasanth Kumar"
              width={1024}
              height={1024}
              priority
              className="h-full w-full rounded-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  const [activeSkill, setActiveSkill] = useState(0);
  const featuredSkill = skills[activeSkill] ?? skills[0];

  return (
    <section id="skills" className="section-shell relative z-10 pb-24 pt-14 sm:pt-16">
      <SectionTitle eyebrow="Skills" title="A focused frontend stack, sharpened for speed and polish." />
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7 }}
          className="glass relative min-h-[430px] overflow-hidden rounded-[2rem] p-7"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_35%_20%,rgba(237,233,254,0.82),transparent_34%),radial-gradient(circle_at_70%_76%,rgba(196,181,253,0.28),transparent_36%)]" />
          <motion.div
            className="absolute left-8 top-8 h-24 w-24 rounded-[38%_62%_55%_45%] border border-sky_aqua/20 bg-sky_aqua/10 blur-xl"
            animate={{ y: [0, 18, 0], scale: [1, 1.08, 1] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute bottom-10 right-10 h-32 w-32 rounded-[58%_42%_44%_56%] border border-white/60 bg-white/70 blur-2xl"
            animate={{ y: [0, -20, 0], x: [0, -12, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          />
          <div className="relative flex min-h-[382px] flex-col justify-between">
            <div>
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-sky_aqua">Core Stack</p>
              <motion.div
                key={featuredSkill.name}
                initial={{ opacity: 0, y: 18, scale: 0.96, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="grid gap-5"
              >
                <div className="grid h-28 w-28 place-items-center rounded-[1.75rem] border border-sky_aqua/20 bg-white/75 shadow-glow backdrop-blur-xl">
                  <Image src={featuredSkill.icon} alt={`${featuredSkill.name} logo`} width={70} height={70} unoptimized className="h-16 w-16 object-contain" />
                </div>
                <div>
                  <h3 className="text-4xl font-semibold leading-tight text-deep_twilight">{featuredSkill.name}</h3>
                  <p className="mt-3 max-w-md leading-7 text-frosted_blue">{featuredSkill.description}</p>
                </div>
              </motion.div>
            </div>
            <div>
              <div className="mb-3 flex items-center justify-between text-sm font-semibold">
                <span>Confidence</span>
                <span className="text-sky_aqua">{featuredSkill.progress}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-sky_aqua/10">
                <motion.span
                  key={featuredSkill.progress}
                  className="block h-full rounded-full bg-gradient-to-r from-white via-sky_aqua to-bright_teal_blue"
                  initial={{ width: 0 }}
                  animate={{ width: `${featuredSkill.progress}%` }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                />
              </div>
            </div>
          </div>
        </motion.div>
        <motion.div variants={container} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} className="grid gap-4 sm:grid-cols-2">
          {skills.map((skill, index) => (
            <motion.button
              key={skill.name}
              type="button"
              variants={fadeUp}
              whileHover={{ y: -8, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onMouseEnter={() => setActiveSkill(index)}
              onFocus={() => setActiveSkill(index)}
              onClick={() => setActiveSkill(index)}
              className={cn(
                "glass focus-ring group relative overflow-hidden rounded-[1.75rem] p-5 text-left transition",
                activeSkill === index && "border-sky_aqua/45 bg-sky_aqua/10 shadow-glow"
              )}
            >
              <span className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-transparent via-sky_aqua to-transparent transition duration-500 group-hover:scale-x-100" />
              <div className="mb-5 flex items-center justify-between gap-3">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-sky_aqua/15 bg-white/75 shadow-glow transition duration-300 group-hover:scale-110 group-hover:bg-sky_aqua/15">
                  <Image src={skill.icon} alt={`${skill.name} logo`} width={34} height={34} unoptimized className="h-9 w-9 object-contain" />
                </span>
                <span className="rounded-full bg-sky_aqua/15 px-3 py-1 text-sm font-semibold text-sky_aqua">{skill.progress}%</span>
              </div>
              <h3 className="mb-2 text-xl font-semibold text-deep_twilight">{skill.name}</h3>
              <p className="mb-5 min-h-[56px] text-sm leading-7 text-frosted_blue">{skill.description}</p>
              <div className="h-2 overflow-hidden rounded-full bg-sky_aqua/10">
                <motion.span
                  className="block h-full rounded-full bg-gradient-to-r from-sky_aqua to-bright_teal_blue"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.progress}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, ease: "easeOut" }}
                />
              </div>
            </motion.button>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="section-shell relative z-10 py-24">
      <SectionTitle eyebrow="Services" title="Web experiences built for clarity, responsiveness, and business momentum." />
      <motion.div variants={container} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} className="grid gap-5 md:grid-cols-2">
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <motion.article
              key={service.title}
              variants={fadeUp}
              whileHover={{ y: -8 }}
              className="group glass relative overflow-hidden rounded-[1.75rem] p-7"
            >
              <span className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-transparent via-sky_aqua to-transparent transition duration-500 group-hover:scale-x-100" />
              <div className="mb-6 grid h-12 w-12 place-items-center rounded-2xl border border-sky_aqua/15 bg-white/75 text-sky_aqua shadow-glow">
                <Icon size={24} />
              </div>
              <h3 className="mb-3 text-2xl font-semibold text-deep_twilight">{service.title}</h3>
              <p className="leading-7 text-frosted_blue">{service.description}</p>
            </motion.article>
          );
        })}
      </motion.div>
    </section>
  );
}

function Projects() {
  function openProject(url: string) {
    window.open(url, "_blank", "noreferrer");
  }

  function handleProjectKeyDown(event: KeyboardEvent<HTMLElement>, url: string) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openProject(url);
    }
  }

  return (
    <section id="projects" className="section-shell relative z-10 py-24">
      <SectionTitle eyebrow="Projects" title="Selected launches with polished presentation and practical product thinking." />
      <motion.div variants={container} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }} className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <motion.article
            key={project.title}
            variants={fadeUp}
            whileHover={{ y: -8, scale: 1.01 }}
            role="link"
            tabIndex={0}
            data-cursor="magnetic"
            aria-label={`Open ${project.title} live demo`}
            onClick={() => openProject(project.url)}
            onKeyDown={(event) => handleProjectKeyDown(event, project.url)}
            className="glass focus-ring group cursor-pointer overflow-hidden rounded-[2rem] p-3"
          >
            <div className={cn("relative aspect-[16/10] overflow-hidden rounded-[1.45rem] bg-gradient-to-br", project.palette)}>
              <Image
                src={project.thumbnail}
                alt={`${project.title} thumbnail`}
                width={1200}
                height={750}
                quality={100}
                sizes="(min-width: 768px) 560px, calc(100vw - 56px)"
                className="h-full w-full object-cover contrast-[1.06] saturate-[1.08] transition duration-700 group-hover:scale-[1.045]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white/20 via-transparent to-transparent opacity-35" />
            </div>
            <div className="p-6">
              <h3 className="mb-3 text-2xl font-semibold text-deep_twilight">{project.title}</h3>
              <p className="mb-5 leading-7 text-frosted_blue">{project.description}</p>
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                onClick={(event) => event.stopPropagation()}
                className="premium-button focus-ring inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold"
              >
                Live Demo
                <ExternalLink size={16} />
              </a>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}

function Qualification() {
  return (
    <section id="qualification" className="section-shell relative z-10 py-24">
      <SectionTitle eyebrow="Qualification" title="A practical path shaped by focused frontend work and continuous improvement." />
      <div className="relative">
        <span className="absolute left-6 top-0 hidden h-full w-px bg-gradient-to-b from-sky_aqua via-french_blue to-transparent md:block" />
        <motion.div variants={container} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} className="grid gap-5">
          {qualifications.map((item) => {
            const Icon = item.icon;
            return (
              <motion.article key={item.title} variants={fadeUp} className="glass relative rounded-[1.75rem] p-6 md:ml-16">
                <div className="absolute -left-[4.5rem] top-6 hidden h-12 w-12 place-items-center rounded-full border border-sky_aqua/25 bg-white text-sky_aqua shadow-glow md:grid">
                  <Icon size={22} />
                </div>
                <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-sky_aqua">{item.year}</p>
                <h3 className="mb-2 text-2xl font-semibold text-deep_twilight">{item.title}</h3>
                <p className="text-frosted_blue">{item.subtitle}</p>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const currentForm = event.currentTarget;
    const form = new FormData(currentForm);
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const message = String(form.get("message") ?? "").trim();
    if (!name || !email.includes("@") || message.length < 10) {
      setError("Please enter your name, a valid email, and a message of at least 10 characters.");
      setSent(false);
      return;
    }
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
    setError("");
    setSent(true);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    currentForm.reset();
  }

  return (
    <section id="contact" className="section-shell relative z-10 py-24">
      <SectionTitle eyebrow="Contact" title="Have a site, landing page, or frontend idea ready to make sharper?" />
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div variants={container} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} className="grid gap-4">
          {contactLinks.map((link) => {
            const Icon = link.icon;
            return (
              <motion.a
                key={link.label}
                variants={fadeUp}
                href={link.href}
                download={link.label === "Resume"}
                target={link.label === "LinkedIn" ? "_blank" : undefined}
                rel={link.label === "LinkedIn" ? "noreferrer" : undefined}
                className="glass focus-ring flex items-center gap-4 rounded-[1.75rem] p-5"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-sky_aqua/15 bg-white/75 text-sky_aqua shadow-glow">
                  <Icon size={21} />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm text-frosted_blue">{link.label}</span>
                  <span className="break-words font-semibold text-deep_twilight">{link.value}</span>
                </span>
              </motion.a>
            );
          })}
        </motion.div>
        <motion.form
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          onSubmit={submit}
          className="glass rounded-[2rem] p-7"
        >
          <div className="grid gap-4">
            <label className="grid gap-2 text-sm font-medium text-deep_twilight">
              Name
              <input name="name" className="focus-ring min-h-12 rounded-2xl border border-sky_aqua/15 bg-white/70 px-4 text-deep_twilight outline-none placeholder:text-frosted_blue/50" placeholder="Your name" />
            </label>
            <label className="grid gap-2 text-sm font-medium text-deep_twilight">
              Email
              <input name="email" type="email" className="focus-ring min-h-12 rounded-2xl border border-sky_aqua/15 bg-white/70 px-4 text-deep_twilight outline-none placeholder:text-frosted_blue/50" placeholder="you@example.com" />
            </label>
            <label className="grid gap-2 text-sm font-medium text-deep_twilight">
              Message
              <textarea name="message" rows={5} className="focus-ring resize-none rounded-2xl border border-sky_aqua/15 bg-white/70 p-4 text-deep_twilight outline-none placeholder:text-frosted_blue/50" placeholder="Tell me about the project" />
            </label>
          </div>
          {error ? <p className="mt-4 text-sm text-red-500">{error}</p> : null}
          {sent ? (
            <p className="mt-4 inline-flex items-center gap-2 text-sm text-sky_aqua">
              <CheckCircle2 size={18} />
              Your email app is opening with this message ready to send.
            </p>
          ) : null}
          <button className="premium-button focus-ring mt-6 inline-flex min-h-12 items-center gap-2 rounded-full px-6 text-sm font-semibold">
            Send Message
            <Send size={18} />
          </button>
        </motion.form>
      </div>
    </section>
  );
}

export function Portfolio() {
  const [theme, setTheme] = useState<Theme>("dark");
  const [active, setActive] = useState("about");

  useEffect(() => {
    document.documentElement.classList.toggle("light", theme === "light");
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { threshold: [0.24, 0.4, 0.6], rootMargin: "-20% 0px -45% 0px" }
    );
    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  const year = useMemo(() => new Date().getFullYear(), []);

  return (
    <main className="aurora min-h-screen overflow-x-hidden">
      <BackgroundEffects />
      <CustomCursor />
      <Navbar theme={theme} setTheme={setTheme} active={active} />
      <Hero />
      <Skills />
      <Services />
      <Projects />
      <Qualification />
      <Contact />
      <footer className="section-shell relative z-10 border-t border-sky_aqua/15 py-8 text-sm text-frosted_blue">
        <p>© {year} Vasanth Kumar. Built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.</p>
      </footer>
    </main>
  );
}

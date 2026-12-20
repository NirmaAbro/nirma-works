"use client";
import { useEffect, useState, type ReactNode, type MouseEvent } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import Image from "next/image";

const links = {
  email: "nirma.abro.cs@gmail.com",
  linkedin: "https://www.linkedin.com/in/nirma-a-85a885230/",
  github: "https://github.com/NirmaAbro",
};
const nav = [["About", "#about"], ["Projects", "#projects"], ["Experience", "#experience"], ["Skills", "#skills"], ["Contact", "#contact"]];
const roles = ["intelligent products", "reliable systems", "accessible tools", "useful research software"];
const stats = [["1st", "of 118 graduates"], ["3.64", "CGPA out of 4.00"], ["22", "months in industry"], ["6+", "hackathons and contests"]];
const tech = ["Python", "TypeScript", "React", "Next.js", "Node.js", "FastAPI", "PyTorch", "MongoDB", "Docker", "AWS", "Azure OpenAI", "GitHub Actions", "Jest", "Tailwind CSS"];

const projects = [
  {
    title: "AI Negotiator", tag: "Hack-Nation Global AI Hackathon, 2026", wide: true,
    text: "A voice agent that reads service requirements from PDFs, images or interviews, then phones providers to collect and negotiate itemized quotes. It ranks offers against benchmarks and flags lowball pricing and hidden fees.",
    stack: ["Next.js", "FastAPI", "OpenAI", "ElevenLabs"]
  },
  {
    title: "IGNIS", tag: "NASA Space Apps Challenge, 2026",
    text: "A dashboard to search and compare NASA microgravity combustion studies. Missing data shows as \"not reported\", and the AI Copilot answers with citations.",
    stack: ["Next.js", "TypeScript", "FastAPI"]
  },
  {
    title: "Code summarization", tag: "Machine learning, 2025",
    text: "An LSTM encoder-decoder with attention that writes plain-English descriptions of Python functions, evaluated with BLEU-4 and ROUGE-L.",
    stack: ["PyTorch", "Seq2Seq", "LSTM"]
  },
  {
    title: "Diet plan engine", tag: "Final-year project, 2025",
    text: "Personalised diet plans from user goals and preferences, generated with structured prompts on Azure OpenAI. I led a team of three.",
    stack: ["MERN", "Azure OpenAI"]
  },
  {
    title: "Mobility platform", tag: "Company project, 2025 to 2026",
    text: "Shuttle, corporate, intercity and e-bike operations in one system, with live fleet tracking, camera streaming and geofenced bookings.",
    stack: ["Next.js", "Node.js", "Socket.IO", "MongoDB"]
  },
];

const work = [
  {
    role: "Full Stack Developer", org: "Chalo Technologies", when: "Jul 2025 to Oct 2026", points: [
      "Built full-stack apps and REST APIs with secure authentication and role-based access.",
      "Integrated live maps and GPS data, and wrote automated tests with Jest.",
      "Set up CI/CD and deployed to DigitalOcean with Nginx and PM2.",
      "Received the Spot On Award for best performance (2025)."]
  },
  {
    role: "Junior React Developer", org: "Plural Dynamics", when: "Aug 2024 to Mar 2025", points: [
      "Built five assessment modules for a learning platform serving students with different disabilities.",
      "Protected sensitive student records with authentication and role-based access.",
      "Redesigned a dashboard to work on phones, tablets and computers.",
      "Fixed a broken build and deployed the fix to AWS."]
  },
  {
    role: "BSc Computer Science", org: "University of Sindh", when: "2021 to 2025", points: [
      "Silver Medalist, ranked first among 118 graduates.",
      "Thesis: an AI-based personalised diet plan recommendation engine."]
  },
];

const skills = [
  ["Languages", ["Python", "TypeScript", "JavaScript"]],
  ["AI and ML", ["PyTorch", "NLP", "Azure OpenAI", "OpenAI API"]],
  ["Front end", ["React", "Next.js", "Tailwind CSS", "Framer Motion"]],
  ["Back end", ["Node.js", "Express", "FastAPI", "REST", "WebSockets", "JWT"]],
  ["Data", ["MongoDB", "MySQL"]],
  ["Delivery", ["Docker", "GitHub Actions", "AWS", "DigitalOcean", "Jest"]],
] as [string, string[]][];

const recognition = [
  "Silver Medalist, University of Sindh. First among 118 graduates.",
  "CALICO Fall 2026, UC Berkeley. 19th of 107 in Pakistan.",
  "CodeSprint LA 2026, UCLA × ICPC. 16th of 211 in the Beginner Division.",
  "Aspire Leaders Program Scholar, 2026.",
  "Yale × BlueQubit quantum hackathon. Solved 6 of 10 circuits.",
];

function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Heading({ children, sub }: { children: ReactNode; sub?: string }) {
  return (
    <Reveal>
      <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">{children}</h2>
      {sub && <p className="mt-3 max-w-xl text-mute">{sub}</p>}
    </Reveal>
  );
}

function Chip({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <span className={`rounded-full px-3 py-1 text-xs font-medium ${dark ? "bg-white/10 text-white" : "bg-lilac text-violet"}`}>
      {children}
    </span>
  );
}

function SpotlightCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const onMove = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  };
  return (
    <motion.article
      onMouseMove={onMove}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className={`group relative overflow-hidden rounded-3xl border border-line p-6 sm:p-8 ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: "radial-gradient(360px circle at var(--x,50%) var(--y,50%), rgba(166,124,82,0.16), transparent 70%)" }}
      />
      <div className="relative">{children}</div>
    </motion.article>
  );
}

function RotatingRole() {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setI((n) => (n + 1) % roles.length), 2800);
    return () => clearInterval(t);
  }, [reduce]);
  return (
    <span className="relative block min-h-[1.2em] overflow-hidden pb-1">
      <AnimatePresence mode="wait">
        <motion.span
          key={i}
          className="inline-block bg-gradient-to-r from-violet via-coral to-aqua bg-clip-text text-transparent"
          initial={reduce ? false : { y: "60%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-60%", opacity: 0 }}
          transition={{ duration: 0.45 }}
        >
          {roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default function Portfolio() {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const words = ["Hi, I'm Nirma.", "I build"];

  return (
    <main>
      <motion.div style={{ scaleX: progress }} className="fixed inset-x-0 top-0 z-50 h-1 origin-left bg-gradient-to-r from-violet via-coral to-aqua" />

      <header className="fixed inset-x-0 top-3 z-40 px-3">
        <nav className="mx-auto flex max-w-5xl items-center justify-between rounded-full border border-line bg-white/80 px-4 py-2.5 shadow-sm backdrop-blur-md sm:px-6">
          <a href="#top" className="font-display font-bold">Nirma Abro</a>
          <ul className="hidden gap-7 text-sm text-mute md:flex">
            {nav.map(([l, h]) => (<li key={h}><a href={h} className="transition-colors hover:text-violet">{l}</a></li>))}
          </ul>
          <a href={`mailto:${links.email}`} className="hidden rounded-full bg-ink px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-violet md:block">Say hello</a>
          <button aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)} className="grid h-9 w-9 place-items-center rounded-full bg-lilac md:hidden">
            <span className="block h-0.5 w-4 bg-ink before:absolute before:-translate-y-1.5 before:block before:h-0.5 before:w-4 before:bg-ink after:absolute after:translate-y-1.5 after:block after:h-0.5 after:w-4 after:bg-ink" />
          </button>
        </nav>
        <AnimatePresence>
          {open && (
            <motion.ul initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
              className="mx-auto mt-2 max-w-5xl space-y-1 rounded-3xl border border-line bg-white p-3 shadow-lg md:hidden">
              {nav.map(([l, h]) => (<li key={h}><a href={h} onClick={() => setOpen(false)} className="block rounded-2xl px-4 py-3 font-medium hover:bg-lilac">{l}</a></li>))}
            </motion.ul>
          )}
        </AnimatePresence>
      </header>

      {/* HERO */}
      <section id="top" className="relative isolate overflow-hidden px-5 pb-16 pt-32 sm:pt-40 lg:pb-24">
        {[
          ["-left-24 top-10 h-72 w-72 bg-violet/30", 24],
          ["right-0 top-24 h-80 w-80 bg-coral/25", 30],
          ["left-1/3 bottom-0 h-64 w-64 bg-aqua/25", 27],
        ].map(([c, d], k) => (
          <motion.div key={k} aria-hidden
            className={`absolute -z-10 rounded-full blur-3xl ${c}`}
            animate={reduce ? undefined : { x: [0, 40, -30, 0], y: [0, -30, 30, 0], scale: [1, 1.15, 0.95, 1] }}
            transition={{ duration: d as number, repeat: Infinity, ease: "easeInOut" }} />
        ))}
        <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <motion.p initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-white/80 px-4 py-1.5 text-sm font-medium backdrop-blur">
              <span className="relative flex h-2.5 w-2.5"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-aqua opacity-75" /><span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-aqua" /></span>
              Open to graduate study and new roles
            </motion.p>
            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
              {words.map((w, i) => (
                <motion.span key={w} className="block"
                  initial={reduce ? false : { opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>{w}</motion.span>
              ))}
              <RotatingRole />
            </h1>
            <motion.p initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-mute sm:text-lg">
              Software engineer and Computer Science silver medalist. I turn complex problems into clear, dependable products, from full-stack web apps to applied AI.
            </motion.p>
            <motion.div initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }} className="mt-8 flex flex-wrap gap-3">
              <motion.a whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} href="#projects" className="rounded-full bg-violet px-7 py-3.5 font-semibold text-white shadow-lg shadow-violet/30">View my work</motion.a>
              <motion.a whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} href={`mailto:${links.email}`} className="rounded-full border border-line bg-white px-7 py-3.5 font-semibold">Get in touch</motion.a>
            </motion.div>
          </div>

          <motion.div initial={reduce ? false : { opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4, duration: 0.8 }} className="relative mx-auto h-72 w-72 sm:h-96 sm:w-96">
            <motion.div aria-hidden className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,#A67C52,#C49A6C,#8B9B83,#A67C52)] opacity-80 blur-[2px]"
              animate={reduce ? undefined : { rotate: 360 }} transition={{ duration: 18, repeat: Infinity, ease: "linear" }} />
            <div className="absolute inset-3 grid place-items-center rounded-full bg-white overflow-hidden">
              <Image
                src="/Profile.jpg"
                alt="Nirma Abro"
                fill
                priority
                className="rounded-full object-cover"
                sizes="(max-width: 640px) 200px, 300px"
              />
            </div>
            {[["React", "-left-4 top-8"], ["Python", "-right-2 top-24"], ["PyTorch", "left-2 bottom-6"], ["Next.js", "right-4 -bottom-2"]].map(([t, pos], k) => (
              <motion.span key={t} className={`absolute rounded-2xl border border-line bg-white px-3.5 py-2 text-sm font-semibold shadow-lg ${pos}`}
                animate={reduce ? undefined : { y: [0, -10, 0] }} transition={{ duration: 3 + k * 0.6, repeat: Infinity, ease: "easeInOut" }}>{t}</motion.span>
            ))}
          </motion.div>
        </div>
      </section>

      <div className="marquee overflow-hidden border-y border-line bg-white py-4" aria-hidden>
        <div className="marquee-track flex w-max gap-10 whitespace-nowrap font-display text-lg font-semibold text-mute">
          {[...tech, ...tech].map((t, i) => (<span key={i} className="flex items-center gap-10">{t}<span className="h-1.5 w-1.5 rounded-full bg-coral" /></span>))}
        </div>
      </div>

      {/* ABOUT */}
      <section id="about" className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          <Heading>Curious engineer, careful about the details.</Heading>
          <Reveal delay={0.1}>
            <p className="text-lg leading-relaxed text-mute">
              I'm a first-generation university graduate from Pakistan with hands-on experience across the stack: interfaces, APIs, testing and cloud deployment. I've built tools for students with disabilities, live vehicle tracking and AI-powered applications. Now I want to go deeper into the theory behind the systems I build, and apply it to real problems.
            </p>
          </Reveal>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map(([n, l], i) => (
            <Reveal key={l} delay={i * 0.08}>
              <div className="rounded-3xl border border-line bg-white p-6">
                <p className="font-display text-4xl font-extrabold text-violet sm:text-5xl">{n}</p>
                <p className="mt-1 text-sm text-mute">{l}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
        <Heading sub="Selected work across AI, research tools and full-stack products.">Projects</Heading>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 0.08} className={p.wide ? "md:col-span-2" : ""}>
              <SpotlightCard className={p.wide ? "bg-ink text-white" : "bg-white"}>
                <p className={`text-sm font-medium ${p.wide ? "text-coral" : "text-violet"}`}>{p.tag}</p>
                <h3 className={`mt-2 font-display font-bold ${p.wide ? "text-3xl sm:text-4xl" : "text-2xl"}`}>{p.title}</h3>
                <p className={`mt-3 max-w-2xl leading-relaxed ${p.wide ? "text-white/70" : "text-mute"}`}>{p.text}</p>
                <div className="mt-5 flex flex-wrap gap-2">{p.stack.map((s) => (<Chip key={s} dark={p.wide}>{s}</Chip>))}</div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="mx-auto max-w-4xl px-5 py-16 sm:py-24">
        <Heading>Experience and education</Heading>
        <ol className="relative mt-12 space-y-8 border-l-2 border-line pl-7 sm:pl-10">
          {work.map((w, i) => (
            <motion.li key={w.org} className="relative"
              initial={reduce ? false : { opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.6, delay: i * 0.05 }}>
              <span className="absolute -left-[39px] top-2 h-4 w-4 rounded-full border-4 border-paper bg-violet ring-2 ring-violet/30 sm:-left-[47px]" />
              <div className="rounded-3xl border border-line bg-white p-6 sm:p-8">
                <p className="text-sm text-mute">{w.when}</p>
                <h3 className="mt-1 font-display text-xl font-bold sm:text-2xl">{w.role}</h3>
                <p className="font-medium text-violet">{w.org}</p>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-mute marker:text-coral">{w.points.map((pt) => (<li key={pt}>{pt}</li>))}</ul>
              </div>
            </motion.li>
          ))}
        </ol>
      </section>

      {/* SKILLS + RECOGNITION */}
      <section id="skills" className="mx-auto grid max-w-6xl gap-5 px-5 py-16 sm:py-24 lg:grid-cols-2">
        <Reveal>
          <div className="h-full rounded-3xl border border-line bg-white p-6 sm:p-8">
            <h2 className="font-display text-3xl font-bold">Skills</h2>
            <div className="mt-6 space-y-5">
              {skills.map(([k, v]) => (
                <div key={k}><p className="mb-2 text-sm font-semibold">{k}</p><div className="flex flex-wrap gap-2">{v.map((s) => (<Chip key={s}>{s}</Chip>))}</div></div>
              ))}
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="h-full rounded-3xl bg-gradient-to-br from-[#8A6340] to-violet p-6 text-white sm:p-8">
            <h2 className="font-display text-3xl font-bold">Recognition</h2>
            <ul className="mt-6 space-y-4">
              {recognition.map((r) => (<li key={r} className="flex gap-3 leading-relaxed"><span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-coral" />{r}</li>))}
            </ul>
          </div>
        </Reveal>
      </section>

      {/* CONTACT */}
      <section id="contact" className="px-5 pb-16 pt-10 sm:pb-24">
        <Reveal>
          <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-ink p-8 text-white sm:p-16">
            <motion.div aria-hidden className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-violet/50 blur-3xl"
              animate={reduce ? undefined : { scale: [1, 1.2, 1] }} transition={{ duration: 8, repeat: Infinity }} />
            <div className="relative">
              <h2 className="max-w-2xl font-display text-3xl font-extrabold leading-tight sm:text-5xl">Let's build something worth building together.</h2>
              <p className="mt-4 max-w-lg text-white/70">Open to graduate programmes, research collaborations and engineering roles.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <motion.a whileHover={{ scale: 1.04 }} href={`mailto:${links.email}`} className="break-all rounded-full bg-white px-6 py-3 font-semibold text-ink">{links.email}</motion.a>
                <motion.a whileHover={{ scale: 1.04 }} href={links.linkedin} className="rounded-full border border-white/25 px-6 py-3 font-semibold">LinkedIn</motion.a>
                <motion.a whileHover={{ scale: 1.04 }} href={links.github} className="rounded-full border border-white/25 px-6 py-3 font-semibold">GitHub</motion.a>
              </div>
            </div>
          </div>
        </Reveal>
        <p className="mt-8 text-center text-sm text-mute">© {new Date().getFullYear()} Nirma Abro</p>
      </section>
    </main>
  );
}

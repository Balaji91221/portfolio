"use client"

import { useRef, type CSSProperties } from "react"
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Github, Linkedin, Mail, Briefcase } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { GlowCard } from "@/components/glow-card"
import { Skills } from "@/components/skills"
import { Magnetic } from "@/components/magnetic"
import { Spotlight } from "@/components/spotlight"
import { RevealText, ImageReveal } from "@/components/reveal"
import balaji from "../public/Balaji.jpg"

const EASE = [0.22, 1, 0.36, 1] as const

type FeaturedProject = {
  id: number
  index: string
  title: string
  description: string
  tech: string[]
  category: string
  image: string
  href: string
  anchor?: string
  imageFit?: "contain" | "cover"
  imageAlt?: string
  imageCaption?: string
  installUrl?: string
}

const featuredProjects: FeaturedProject[] = [
  {
    id: 4,
    index: "01",
    title: "PromptForge",
    description:
      "Refines rough requests into clearer prompts inside browser chats and coding agents. Review the rewrite, see what changed, and use your own model provider.",
    tech: ["TypeScript", "Chrome MV3", "MCP", "LLMs"],
    category: "Developer Tools",
    image: "/projects/promptforge.png",
    imageFit: "contain",
    imageAlt: "PromptForge rewriting a request in ChatGPT, with explanations and coaching. Sample output from a test model.",
    imageCaption: "Browser extension demo · Sample output from a test model",
    href: "https://github.com/Balaji91221/promptforge",
    installUrl: "https://github.com/Balaji91221/promptforge#install-in-2-minutes",
    anchor: "promptforge",
  },
  {
    id: 1,
    index: "02",
    title: "Agent2Agent — Multi-Agent Orchestration",
    description:
      "Agent-to-agent communication, tool use, and autonomous task delegation between cooperating LLM agents.",
    tech: ["Python", "Agents", "LLMs", "Tool Use"],
    category: "Agentic AI",
    image: "/projects/generated-v2/agent2agent.webp",
    href: "https://github.com/Balaji91221/Agent2Agent-project",
  },
  {
    id: 2,
    index: "03",
    title: "Voice Agent — Retell AI",
    description:
      "Real-time conversational voice agent that handles phone-style interactions end-to-end on an LLM-voice platform.",
    tech: ["TypeScript", "Retell AI", "Voice", "LLM"],
    category: "Agentic AI",
    image: "/projects/generated-v2/voice-agent-retell.webp",
    href: "https://github.com/Balaji91221/voiceagent-",
  },
  {
    id: 3,
    index: "04",
    title: "Semantic Search Engine",
    description:
      "Search by meaning, not keywords, with vector embeddings and Next.js. The foundation of a production RAG pipeline.",
    tech: ["Next.js", "Vector DB", "Embeddings", "RAG"],
    category: "LLM / RAG",
    image: "/projects/generated-v2/semantic-search-engine.webp",
    href: "https://search-with-semantic.vercel.app",
  },
]

const writingTopics = [
  { title: "Agentic AI & MCP", desc: "Tool design, multi-agent patterns, what breaks in production." },
  { title: "RAG that holds up", desc: "Hybrid search, reranking, evaluation and answer grounding." },
  { title: "LLM infrastructure", desc: "Gateways, cost control, streaming, provider fallback." },
  { title: "Model landscape", desc: "New releases, open-weight models, running them with Ollama." },
  { title: "System design for AI", desc: "Full-stack architecture around models, from API to UI." },
]

const stats = [
  { value: "1+", label: "Years in production AI" },
  { value: "20+", label: "Open-source projects" },
  { value: "2", label: "Invited guest lectures" },
  { value: "1", label: "IEEE publication" },
]

/** Per-line delay for the hero's masked line reveal (see .mask-line in globals.css). */
type LineDelayStyle = CSSProperties & Record<"--line-delay", string>
const lineDelay = (seconds: string): LineDelayStyle => ({ "--line-delay": seconds })

export default function HomePage() {
  const heroRef = useRef<HTMLElement>(null)
  const prefersReduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] })
  const heroTextY = useTransform(scrollYProgress, [0, 1], [0, 120])
  const heroImageY = useTransform(scrollYProgress, [0, 1], [0, 60])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0])

  /** Hero copy rises in on first paint. */
  const heroIn = (delay: number) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, ease: EASE, delay },
        }

  /** Portraits move only, never from opacity 0, so the first paint is not delayed. */
  const portraitIn = (delay: number) =>
    prefersReduced
      ? {}
      : {
          initial: { y: 24, scale: 0.98 },
          animate: { y: 0, scale: 1 },
          transition: { duration: 0.8, ease: EASE, delay },
        }

  /** Scroll-in entrance for the sections below the fold. */
  const reveal = (i = 0) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.6, ease: EASE, delay: i * 0.06 },
        }

  return (
    <div className="min-h-screen">
      {/* ============ HERO ============ */}
      <section
        ref={heroRef}
        className="relative overflow-hidden min-h-[100svh] flex flex-col justify-center pt-24 pb-16 px-4 md:px-6 lg:px-8"
      >
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 grid-pattern opacity-20" />
          <div className="aurora" />
        </div>
        <Spotlight />

        <motion.div
          style={prefersReduced ? undefined : { y: heroTextY, opacity: heroOpacity }}
          className="container mx-auto max-w-7xl relative z-10"
        >
          <div className="grid grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Copy */}
            <div className="col-span-12 lg:col-span-8">
              {/* Compact portrait for phones and tablets; the full column below is desktop only */}
              <motion.div
                {...portraitIn(0)}
                className="lg:hidden mb-4 h-20 w-20 sm:mb-6 sm:h-28 sm:w-28 overflow-hidden rounded-lg ring-1 ring-border bg-card"
              >
                <Image
                  src={balaji}
                  alt="Kelavath Balaji Naik"
                  width={112}
                  height={112}
                  className="h-full w-full object-cover object-center"
                  priority
                />
              </motion.div>

              <motion.p
                {...heroIn(0)}
                className="text-xs font-mono uppercase tracking-[0.3em] text-primary mb-4 sm:mb-8"
              >
                Applied AI Engineer · Samco Securities · India
              </motion.p>

              <h1 className="mask-lines mb-4 sm:mb-8 select-none">
                <span className="mask-line">
                  <span
                    style={lineDelay("0.05s")}
                    className="font-bold tracking-tight leading-[0.95] text-[clamp(3rem,8vw,6.5rem)]"
                  >
                    Kelavath
                  </span>
                </span>
                <span className="mask-line">
                  <span
                    style={lineDelay("0.16s")}
                    className="font-bold tracking-tight leading-[0.95] text-[clamp(3rem,8vw,6.5rem)]"
                  >
                    Balaji Naik
                  </span>
                </span>
              </h1>

              <div className="mask-lines mb-4 sm:mb-8">
                <span className="mask-line">
                  <span
                    style={lineDelay("0.3s")}
                    className="text-xl md:text-2xl text-muted-foreground"
                  >
                    Agentic AI · RAG · MCP · Production LLM Systems
                  </span>
                </span>
              </div>

              <motion.p
                {...heroIn(0.45)}
                className="text-base md:text-lg text-muted-foreground max-w-xl leading-relaxed mb-5 sm:mb-10"
              >
                I build and operate production AI systems across voice AI, RAG, and multi-agent
                automation. I work with Claude and ChatGPT, build MCP tooling, and write about
                applied AI engineering on{" "}
                <a
                  href="https://www.linkedin.com/in/kelavathbalajinaik/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-sweep font-medium text-foreground hover:text-primary transition-colors duration-200"
                >
                  LinkedIn
                </a>
                .
              </motion.p>

              <motion.div {...heroIn(0.5)} className="mb-6">
                <a
                  href="#promptforge"
                  className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primary hover:underline underline-offset-4"
                >
                  Featured project: PromptForge
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </motion.div>

              <motion.div
                {...heroIn(0.55)}
                className="flex flex-col sm:flex-row sm:items-center gap-4"
              >
                <Magnetic strength={0.15} className="w-full sm:w-auto">
                  <Button
                    asChild
                    size="lg"
                    className="group btn-shine w-full sm:w-auto rounded-full h-12 px-7"
                  >
                    <Link href="/projects">
                      View my work
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                  </Button>
                </Magnetic>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto rounded-full h-12 px-7"
                >
                  <Link href="/contact">Get in touch</Link>
                </Button>
                <div className="flex items-center gap-1 -ml-3 sm:ml-2 text-muted-foreground">
                  <a
                    href="https://github.com/Balaji91221"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full hover:text-primary transition-colors duration-200"
                  >
                    <Github className="h-5 w-5" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/kelavathbalajinaik/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full hover:text-primary transition-colors duration-200"
                  >
                    <Linkedin className="h-5 w-5" />
                  </a>
                  <a
                    href="mailto:kbalaji15j@gmail.com"
                    aria-label="Email"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full hover:text-primary transition-colors duration-200"
                  >
                    <Mail className="h-5 w-5" />
                  </a>
                </div>
              </motion.div>
            </div>

            {/* Portrait (desktop). Parallax on the outer wrapper, entrance on the inner one. */}
            <motion.div
              style={prefersReduced ? undefined : { y: heroImageY }}
              className="hidden lg:block col-span-4"
            >
              <motion.div {...portraitIn(0.3)} className="relative">
                <div className="absolute -inset-6 rounded-lg bg-primary/15 blur-3xl" aria-hidden />
                <div className="relative aspect-[4/5] rounded-lg overflow-hidden ring-1 ring-border bg-card">
                  <Image
                    src={balaji}
                    alt="Kelavath Balaji Naik"
                    fill
                    className="object-cover object-center"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-transparent pointer-events-none" />
                </div>
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/90 backdrop-blur-md px-4 py-2 whitespace-nowrap shadow-lg">
                  <span className="inline-flex h-2 w-2 rounded-full bg-primary" />
                  <span className="text-xs font-mono uppercase tracking-widest">
                    Open to opportunities
                  </span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* ============ STATS ============ */}
      <section className="py-24 md:py-28 px-4 md:px-6 lg:px-8">
        <div className="container mx-auto max-w-6xl">
          <motion.div {...reveal(0)}>
            <GlowCard className="card-glow grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-border/60 rounded-lg border border-border/60 bg-card overflow-hidden">
              {stats.map((stat) => (
                <div key={stat.label} className="p-8 md:p-10">
                  <p className="text-4xl md:text-5xl font-bold tracking-tight">{stat.value}</p>
                  <p className="mt-3 text-xs font-mono uppercase tracking-[0.25em] text-muted-foreground">
                    {stat.label}
                  </p>
                </div>
              ))}
            </GlowCard>
          </motion.div>
        </div>
      </section>

      {/* ============ SELECTED WORK — sticky stack ============ */}
      <section className="border-t border-border/60 py-24 md:py-32 px-4 md:px-6 lg:px-8 relative">
        <div className="container mx-auto max-w-6xl relative">
          <div className="flex items-end justify-between flex-wrap gap-6 mb-16 md:mb-20">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.3em] text-primary mb-4">
                01 — Selected Work
              </p>
              <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
                <RevealText>Selected work</RevealText>
              </h2>
            </div>
            <Link
              href="/projects"
              className="group inline-flex min-h-11 items-center gap-2 text-sm font-mono uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors duration-200"
            >
              All projects
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Cards stack over each other as you scroll */}
          <div className="flex flex-col gap-8 md:gap-0">
            {featuredProjects.map((project, i) => (
              <div
                key={project.id}
                id={project.anchor}
                className="md:sticky scroll-mt-28"
                style={{ top: `calc(7rem + ${i * 2.75}rem)` }}
              >
                <GlowCard className="card-glow card-lift group grid md:grid-cols-2 overflow-hidden rounded-lg border border-border/60 bg-card shadow-xl shadow-background/60 md:mb-10">
                  <div className="p-8 md:p-12 flex flex-col order-2 md:order-1">
                    <div className="flex items-center gap-4 mb-6">
                      <span className="text-stroke font-bold text-4xl md:text-5xl leading-none">
                        {project.index}
                      </span>
                      <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-primary border border-primary/30 rounded-full px-3 py-1">
                        {project.category}
                      </span>
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold tracking-tight mb-4 group-hover:text-primary transition-colors duration-200">
                      <a href={project.href} target="_blank" rel="noopener noreferrer">
                        {project.title}
                      </a>
                    </h3>
                    <p className="text-muted-foreground leading-relaxed mb-8">
                      {project.description}
                    </p>
                    <div className="mt-auto flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <Badge
                          key={t}
                          variant="outline"
                          className="rounded-full border-border/60 text-[11px] font-mono uppercase tracking-wider"
                        >
                          {t}
                        </Badge>
                      ))}
                    </div>
                    {project.installUrl && (
                      <div className="flex flex-wrap items-center gap-5 mt-6 text-sm font-medium">
                        <a href={project.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 hover:text-primary transition-colors" aria-label={`${project.title} — source code on GitHub`}>
                          <Github className="h-4 w-4" aria-hidden="true" /> Code
                        </a>
                        <a href={project.installUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-primary hover:underline underline-offset-4" aria-label={`${project.title} — installation guide`}>
                          Install <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      </div>
                    )}
                  </div>
                  <div className="relative aspect-[16/11] md:aspect-auto md:min-h-[22rem] overflow-hidden order-1 md:order-2 border-b md:border-b-0 md:border-l border-border/60">
                    <ImageReveal delay={0.1}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={project.image}
                        alt={project.imageAlt ?? project.title}
                        width={800}
                        height={486}
                        loading="lazy"
                        decoding="async"
                        className={`absolute inset-0 h-full w-full ${project.imageFit === "contain" ? "object-contain bg-white" : "object-cover"}`}
                      />
                    </ImageReveal>
                    {project.imageCaption ? (
                      <p className="absolute inset-x-0 bottom-0 bg-card/95 px-3 py-2 text-[10px] text-muted-foreground">
                        {project.imageCaption}
                      </p>
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-r from-card/40 to-transparent pointer-events-none hidden md:block" />
                    )}
                  </div>
                </GlowCard>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Skills index="02" eyebrow="Skills" title="What I work with" showLandscape />

      {/* ============ WRITING ============ */}
      <section className="border-t border-border/60 py-24 md:py-32 px-4 md:px-6 lg:px-8">
        <div className="container mx-auto max-w-6xl">
          <div className="mb-12 md:mb-16">
            <p className="text-xs font-mono uppercase tracking-[0.3em] text-primary mb-4">
              03 — Writing
            </p>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
              <RevealText>I write about applied AI</RevealText>
            </h2>
          </div>

          <div className="grid md:grid-cols-[1.2fr_1fr] gap-5">
            <motion.div {...reveal(0)}>
              <GlowCard className="card-glow card-lift h-full rounded-lg border border-primary/40 bg-card p-8 md:p-10">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 mb-6">
                  <Linkedin className="h-5 w-5 text-primary" />
                </div>
                <h3 className="text-2xl md:text-3xl font-bold tracking-tight mb-3">
                  Content creator on LinkedIn
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  Regular posts on what it takes to run AI in production: agent design, RAG that
                  holds up, LLM infrastructure, MCP tooling, and the open-source model landscape.
                </p>
                <Button asChild size="lg" className="group rounded-full h-12 px-7">
                  <a
                    href="https://www.linkedin.com/in/kelavathbalajinaik/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Follow on LinkedIn
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </a>
                </Button>
              </GlowCard>
            </motion.div>

            <motion.div {...reveal(1)}>
              <GlowCard className="card-glow card-lift h-full rounded-lg border border-border/60 bg-card p-8 md:p-10">
                <p className="text-xs font-mono uppercase tracking-[0.25em] text-muted-foreground mb-6">
                  What I write about
                </p>
                <ul className="space-y-4">
                  {writingTopics.map((t) => (
                    <li key={t.title} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      <div>
                        <p className="font-semibold tracking-tight">{t.title}</p>
                        <p className="text-sm text-muted-foreground leading-relaxed">{t.desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </GlowCard>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============ CURRENT ROLE ============ */}
      <section className="border-t border-border/60 py-20 md:py-24 px-4 md:px-6 lg:px-8">
        <div className="container mx-auto max-w-6xl">
          <motion.div {...reveal(0)}>
            <GlowCard className="card-glow card-lift flex flex-col sm:flex-row items-start sm:items-center gap-6 rounded-lg border border-border/60 bg-card p-8 md:p-12">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-primary/10">
                <Briefcase className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-xs font-mono uppercase tracking-[0.25em] text-primary mb-2">
                  Currently
                </p>
                <p className="text-xl md:text-2xl font-semibold tracking-tight">
                  Applied AI Engineer @ Samco Securities
                </p>
                <p className="text-muted-foreground leading-relaxed mt-1">
                  Voice AI, RAG systems, LLM infrastructure and MCP tooling in production.
                </p>
              </div>
            </GlowCard>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

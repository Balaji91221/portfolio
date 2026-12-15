"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { RotateCw, ArrowRight, AudioLines, Search, Workflow, Server } from "lucide-react"
import portrait from "@/public/balaji-professional.jpg"
import { systems } from "@/lib/profile"

function Network() {
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const element = canvas.current!
    const context = element.getContext("2d")
    if (!context) return
    const reduce = matchMedia("(prefers-reduced-motion: reduce)")
    let frame = 0
    const start = performance.now()
    function draw(now: number) {
      const time = reduce.matches ? 0 : Math.min(1, (now - start) / 4400)
      const phase = Math.sin(time * Math.PI / 2) * 1.4
      context!.clearRect(0, 0, 1200, 640)
      for (let row = 0; row < 34; row++) {
        context!.beginPath()
        context!.strokeStyle = row < 17 ? "rgba(39,221,172,.38)" : "rgba(46,189,242,.36)"
        for (let x = 0; x <= 1200; x += 8) {
          const y = 316 + 134 * Math.sin(x / 162 + phase + row * .032)
            + (row - 17) * (6 + 5 * Math.cos(x / 85 + phase))
          context!.lineTo(x, y)
          if ((x / 8 + row * 17) % 43 === 0) {
            context!.fillStyle = row < 17 ? "#35e5ab" : "#49ceff"
            context!.fillRect(x - 2, y - 2, 4, 4)
          }
        }
        context!.stroke()
      }
      if (time < 1 && !reduce.matches) frame = requestAnimationFrame(draw)
    }
    const restart = () => {
      cancelAnimationFrame(frame)
      draw(performance.now())
    }
    restart()
    reduce.addEventListener("change", restart)
    return () => {
      cancelAnimationFrame(frame)
      reduce.removeEventListener("change", restart)
    }
  }, [])
  return <canvas ref={canvas} width="1200" height="640" aria-hidden="true" className="network" />
}

export function ProfileCard() {
  const [back, setBack] = useState(false)
  return (
    <>
      <Network />
      <button className="identity" aria-pressed={back} aria-label="Flip profile card" onClick={() => setBack(!back)}>
        <span className="identity-inner">
          <span className="identity-face" aria-hidden={back}>
            <Image className="portrait" src={portrait} alt="Kelavath Balaji Naik" sizes="(max-width:719px) 96px, 320px" priority />
            <span className="identity-caption">KBN · India <RotateCw size={16} /></span>
          </span>
          <span className="identity-face reverse" aria-hidden={!back}>
            <AudioLines size={32} />
            <strong>Applied AI Engineer</strong>
            <span>Samco Securities</span>
            <span>Voice AI · Retrieval · MCP</span>
            <RotateCw size={16} />
          </span>
        </span>
      </button>
    </>
  )
}

const metrics = [
  { value: 62, unit: "%", label: "Lower first-response latency" },
  { value: 10, unit: "+", label: "Model providers integrated" },
  { value: 2, unit: "", label: "Invited lectures at VIT-AP" },
]

export function Metrics() {
  const [fraction, setFraction] = useState(1)
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const start = performance.now()
    let frame = 0
    function tick(now: number) {
      const progress = Math.min(1, (now - start) / 800)
      setFraction(1 - (1 - progress) ** 3)
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [])
  return <dl className="metrics">{metrics.map(({ value, unit, label }) => (
    <div key={label}>
      <dt>{label}</dt>
      <dd><span aria-hidden="true">{Math.round(value * fraction)}{unit}</span><span className="sr-only">{value}{unit}</span></dd>
    </div>
  ))}</dl>
}

const flows = [
  { slug: "voice", icon: AudioLines, steps: [
    ["Speech", "LiveKit receives the caller’s audio and streams it to a speech recognizer."],
    ["Model", "The model interprets the transcript and can call tools during the conversation."],
    ["Reply", "Speech synthesis streams the response back. A second worker supports direct speech-to-speech calls."],
  ] },
  { slug: "rag", icon: Search, steps: [
    ["Retrieve", "Search combines exact keyword matches with semantically similar passages."],
    ["Rerank", "The service merges the two rankings and uses an LLM to prioritize relevant passages."],
    ["Verify", "A separate check compares the proposed answer against the retrieved evidence."],
  ] },
  { icon: Server, steps: [
    ["Request", "Applications send chat, embedding or reranking requests through one API."],
    ["Route", "The gateway checks provider availability and can switch providers after failure."],
    ["Measure", "Usage records feed cost dashboards, alerts and budget controls."],
  ] },
  { slug: "mcp", icon: Workflow, steps: [
    ["Schema", "GraphQL, OpenAPI and MySQL operations become tool definitions."],
    ["Approve", "Teams review descriptions, choose tools and attach role-based access policies."],
    ["Publish", "The deployment pipeline publishes an MCP server with health checks and rollback."],
  ] },
]

export function SystemCards() {
  return <div className="systems">{systems.map((system, index) => (
    <SystemCard key={system.title} system={system} flow={flows[index]} />
  ))}</div>
}

function SystemCard({ system, flow }: { system: typeof systems[number]; flow: typeof flows[number] }) {
  const [step, setStep] = useState(0)
  const Icon = flow.icon
  return (
    <article>
      <Icon className="text-primary mb-4" aria-hidden />
      <h3>{system.title}</h3>
      <p>{system.summary}</p>
      {Icon === AudioLines && <div className="wave" aria-hidden>{Array.from({ length: 56 }, (_, i) =>
        <i key={i} style={{ height: 4 + Math.abs(Math.sin(i * .44) * Math.sin(i * 1.7)) * 30, animationDelay: i * 15 + "ms" }} />
      )}</div>}
      <div className="pipeline" role="group" aria-label={system.title + " stages"}>
        {flow.steps.map(([label], i) => <button key={label} aria-pressed={step === i} onClick={() => setStep(i)}>
          {i > 0 && <ArrowRight aria-hidden size={14} />}{label}
        </button>)}
      </div>
      <p className="stage" aria-live="polite" key={step}>{flow.steps[step][1]}</p>
      <details><summary>Architecture and reliability</summary><p>{system.detail}</p><small>{system.stack}</small></details>
      {flow.slug && <Link className="inline-block mt-4 underline underline-offset-4" href={"/lab/" + flow.slug}>Try the simulation</Link>}
    </article>
  )
}

"use client"

import { useState } from "react"
import { ArrowRight, AudioLines, Database, GitBranch, Wrench } from "lucide-react"
import { peaks, speechEnd } from "@/lib/call"
import type { Lab } from "@/lib/labs"

const icons = { voice: AudioLines, rag: Database, mcp: Wrench, agents: GitBranch }

export function Simulation({ lab }: { lab: Lab }) {
  const [restricted, setRestricted] = useState(false)
  const [step, setStep] = useState(0)
  const [progress, setProgress] = useState(0)
  const [audioError, setAudioError] = useState(false)
  const trace = restricted && lab.fallback ? lab.fallback : lab.trace
  const voice = lab.slug === "voice"
  const Icon = icons[lab.slug as keyof typeof icons]
  return (
    <section className="sim" aria-label="Interactive demonstration">
      <div className="sample">
        <div className="legend"><Icon size={20} /> Simulated {voice ? "call" : "request"}</div>
        <h2>{lab.question}</h2>
        {voice ? (
          <>
            <div className="bars" aria-hidden="true">
              {peaks.map((peak, i) => <i key={i} style={{ height: Math.max(4, peak) + "%" }} data-played={i < peaks.length * progress} />)}
            </div>
            <audio controls preload="metadata" src="/sample-call.mp3" aria-label="Synthetic call recording"
              onError={() => setAudioError(true)}
              onTimeUpdate={({ currentTarget: player }) => {
                const time = player.currentTime
                setProgress(time / player.duration || 0)
                setStep(time < speechEnd ? 0 : time < speechEnd + 1 ? 1 : 2)
              }} />
            <small>{audioError ? "Recording unavailable. Read the transcript below." : "Synthetic voices · 1 second simulated response delay"}</small>
            <div className="transcript">
              <p aria-current={step === 0}>Caller · {lab.question}</p>
              <p aria-current={step === 2}>Agent · {trace[2]}</p>
            </div>
          </>
        ) : (
          <>
            {lab.slug === "rag" && <p>{restricted ? "Care guide only · Wash jackets on a cold cycle." : "Returns policy §2 · Jackets may be returned within 30 days of delivery."}</p>}
            <label>
              <input type="checkbox" checked={restricted} onChange={event => {
                setRestricted(event.target.checked)
                setStep(0)
              }} />
              {lab.challenge}
            </label>
            <small>Sample data · Runs locally in your browser</small>
          </>
        )}
      </div>
      <div className="trace">
        <h3>Request path</h3>
        <ol>
          {lab.stages.map((stage, index) => (
            <li key={stage}>
              <button aria-pressed={step === index} onClick={() => setStep(index)}>
                <strong>{stage}</strong>
                <span>{trace[index]}</span>
              </button>
            </li>
          ))}
        </ol>
        {!voice && <button className="advance" onClick={() => setStep((step + 1) % trace.length)}>
          {step === trace.length - 1 ? "Restart" : "Next stage"} <ArrowRight size={16} />
        </button>}
      </div>
    </section>
  )
}

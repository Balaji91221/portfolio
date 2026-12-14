import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight, Download } from "lucide-react"
import portrait from "@/public/balaji-professional.jpg"
import { expertise, systems } from "@/lib/profile"

export default function HomePage() {
  return (
    <div className="shell">
      <section className="intro">
        <div>
          <p className="kicker">Applied AI Engineer · Samco Securities</p>
          <h1>Kelavath<br />Balaji Naik</h1>
          <p className="lead">I build voice agents, document search and the infrastructure that keeps AI applications running in production.</p>
          <div className="actions">
            <Link className="action primary" href="/projects">View projects <ArrowUpRight size={17} /></Link>
            <a className="action" href="/resume.pdf" download>Download résumé <Download size={16} /></a>
          </div>
          <div className="flex gap-6 mt-5 text-sm">
            <a href="https://www.linkedin.com/in/kelavathbalajinaik/">LinkedIn</a>
            <a href="https://github.com/Balaji91221">GitHub</a>
          </div>
        </div>
        <Image className="portrait" src={portrait} alt="Kelavath Balaji Naik" sizes="(max-width: 719px) 84px, (max-width: 1024px) 30vw, 340px" priority />
      </section>
      <section className="band">
        <div><p className="kicker">Experience</p><h2>Samco Securities</h2><p>Applied AI Engineer · July 2025 – Present</p></div>
        <div>
          <p className="lead">I reduced the time to first response for Gemini voice calls from <strong>3.77 s to 1.45 s</strong>.</p>
          <p>I also built a shared gateway for 10+ providers and a workflow for deploying agent tools with approval and rollback.</p>
          <Link href="/experience">Full experience</Link>
        </div>
      </section>
      <section className="block-section">
        <p className="kicker">Engineering projects</p>
        <h2>Production systems</h2>
        <div className="systems">
          {systems.map(system => (
            <article key={system.title}>
              <h3>{system.title}</h3>
              <p>{system.summary}</p>
              <details><summary>Architecture and reliability</summary><p>{system.detail}</p><small>{system.stack}</small></details>
            </article>
          ))}
        </div>
        <Link href="/projects">Explore independent projects</Link>
      </section>
      <section className="band" id="skills">
        <div><p className="kicker">Technical expertise</p><h2>Engineering toolkit</h2><p>I work with Claude and ChatGPT and test agent integrations with Claude Code.</p></div>
        <dl>{expertise.map(([name, tools]) => <div key={name}><dt>{name}</dt><dd>{tools}</dd></div>)}</dl>
      </section>
      <section className="band">
        <h2>Education</h2>
        <div><h3>VIT-AP University · 2021–2025</h3><p>B.Tech in Computer Science and Engineering, AI &amp; ML. CGPA 8.8/10.</p><Link href="/about">Education and certifications</Link></div>
      </section>
      <section className="band">
        <h2>Writing &amp; talks</h2>
        <div><p>I write about agent tools, retrieval and model infrastructure. At VIT-AP, I gave two guest lectures on generative AI and its use in industry.</p>
          <div className="flex flex-wrap gap-5"><a href="https://www.linkedin.com/in/kelavathbalajinaik/recent-activity/posts/">LinkedIn posts</a><Link href="/experience#talks">Guest lectures</Link></div>
        </div>
      </section>
    </div>
  )
}

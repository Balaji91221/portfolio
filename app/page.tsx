import Link from "next/link"
import { Metrics, ProfileCard, SystemCards } from "@/components/portfolio-motion"
import { ArrowUpRight, Download } from "lucide-react"
import { expertise } from "@/lib/profile"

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
          <div className="flex flex-wrap gap-4 mt-5 text-sm">
            <Link href="/lab/voice" className="text-primary font-semibold">Try AI Systems Lab</Link>
            <a href="https://www.linkedin.com/in/kelavathbalajinaik/">LinkedIn</a>
            <a href="https://github.com/Balaji91221">GitHub</a>
          </div>
        </div>
        <ProfileCard />
      </section>
      <Metrics />
      <section className="band">
        <div><p className="kicker">Experience</p><h2>Samco Securities</h2><p>Applied AI Engineer · July 2025 – Present</p></div>
        <div>
          <p className="lead">I reduced the time to first response for Gemini voice calls from <strong>3.77 s to 1.45 s</strong>.</p>
          <p>I also built a shared gateway for 10+ providers and a workflow for deploying agent tools with approval and rollback.</p>
          <Link href="/experience">Full experience</Link>
        </div>
      </section>
      <section className="block-section" id="systems">
        <p className="kicker">Engineering projects</p>
        <h2>Production systems</h2>
        <SystemCards />
        <Link className="block mb-4" href="/lab/agents">Explore the multi-agent platform</Link>
        <Link href="/projects">Explore independent projects</Link>
      </section>
      <section className="band" id="skills">
        <div><p className="kicker">Technical expertise</p><h2>Engineering toolkit</h2><p>I work with Claude and ChatGPT and test agent integrations with Claude Code.</p></div>
        <dl>{expertise.map(([name, tools]) => <div key={name}><dt>{name}</dt><dd>{tools}</dd></div>)}</dl>
      </section>
      <section className="band timeline">
        <div>
          <h2>Engineering milestones</h2>
          <p>From applied research to production AI and teaching.</p>
        </div>
        <div>
          <article>
            <h3>2026 · Guest lecturer at VIT-AP</h3>
            <p>Two invited sessions on generative AI and its use in industry.</p>
            <Link href="/experience#talks">View lecture posters</Link>
          </article>
          <article>
            <h3>2025 · Joined Samco Securities</h3>
            <p>Built voice, retrieval and deployment systems for a brokerage.</p>
            <Link href="/lab/voice">Explore the voice pipeline</Link>
          </article>
          <article>
            <h3>2021–2025 · VIT-AP University</h3>
            <p>B.Tech in Computer Science and Engineering, AI &amp; ML. CGPA 8.8/10.</p>
            <p>My IEEE publication explores early skin cancer identification using 3D total body photography.</p>
            <Link href="/about">Oracle and Microsoft certifications</Link>
          </article>
        </div>
      </section>
      <section className="band">
        <h2>Writing &amp; open source</h2>
        <div><p>I write about agent tools, retrieval and model infrastructure. My PromptForge guide covers how one rewrite engine runs inside a browser extension and an MCP server.</p>
          <div className="flex flex-wrap gap-5"><a href="https://www.linkedin.com/in/kelavathbalajinaik/recent-activity/posts/">LinkedIn posts</a><a href="https://github.com/Balaji91221/promptforge#architecture">PromptForge architecture</a><a href="https://github.com/Balaji91221?tab=repositories&amp;sort=updated">Recent repositories</a></div>
        </div>
      </section>
    </div>
  )
}

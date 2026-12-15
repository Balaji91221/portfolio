import { ImageViewer } from "@/components/image-viewer"
import { systems } from "@/lib/profile"

export default function Experience() {
  return (
    <div className="shell inner">
      <h1>Experience</h1>
      <section className="band timeline">
        <div><p className="kicker">July 2025 – Present</p><h2>Samco Securities</h2><p>Applied AI Engineer · Chennai, remote</p></div>
        <div>{systems.map(system => <article key={system.title}>
          <h3>{system.title}</h3><p>{system.summary} {system.detail}</p><small>{system.stack}</small>
        </article>)}</div>
      </section>
      <section className="band timeline">
        <h2>Earlier roles</h2>
        <div>
          <details><summary>Full-Stack Developer · DigitalFortress</summary><small>August – November 2024</small><p>I built enterprise dashboards with Next.js and Redux, using WebSockets to keep operational data current.</p></details>
          <details><summary>Frontend Intern · VTBIF Incubation Center</summary><small>January – March 2024</small><p>I built a responsive React landing page and improved the Node.js and Express APIs behind it.</p></details>
          <details><summary>AI &amp; ML Extern · SmartBridge</summary><small>August – November 2023</small><p>I trained supervised and unsupervised models with Python and scikit-learn.</p></details>
        </div>
      </section>
      <section className="band" id="talks">
        <h2>Guest lectures</h2>
        <div>
          <article>
            <h3>AI in the Real World</h3>
            <p>VIT-AP executive development programme · April 2026</p>
            <ImageViewer src="/lectures/edp.webp" title="AI in the Real World" label="View programme" />
          </article>
          <article>
            <h3>AI, ML and the evolution of generative AI</h3>
            <p>VIT-AP AI Pre-Summit · February 2026</p>
            <ImageViewer src="/lectures/image.webp" title="AI, ML and the evolution of generative AI" label="View event poster" />
          </article>
        </div>
      </section>
    </div>
  )
}

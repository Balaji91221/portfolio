import { ImageViewer } from "@/components/image-viewer"

const certificates = [
  { title: "Oracle Certified Generative AI Professional", org: "Oracle University", img: "/certificates/oracle-genai-professional.webp" },
  { title: "Oracle Certified Data Science Professional", org: "Oracle University", img: "/certificates/oracle-ds.webp" },
  { title: "Oracle Certified Foundations Associate", org: "Oracle University", img: "/certificates/oracle-foundations.webp" },
  { title: "Microsoft Azure AI Fundamentals", org: "Microsoft", img: "/certificates/azure-ai-fundamentals.webp" },
  { title: "AI/ML Externship", org: "Google Developers × SmartInternz", img: "/certificates/google-externship.webp" },
  { title: "GitHub Certification", org: "GitHub", img: "/certificates/github.webp" },
  { title: "NERD+ (DSA in Java)", org: "iAmNeo NeoColab", img: "/certificates/dsa.webp" },
]

export default function About() {
  return (
    <div className="shell inner">
      <h1>About me</h1>
      <section className="band">
        <h2>Applied AI engineering</h2>
        <div>
          <p className="lead">I’m Balaji, an engineer based in India. At Samco Securities I work on conversational AI, search and model infrastructure.</p>
          <p>My work spans the APIs that connect agents to tools, the interfaces where teams configure them and the deployment pipelines that keep them available.</p>
          <a href="/resume.pdf" download>Download résumé</a>
        </div>
      </section>
      <section className="band">
        <h2>Education &amp; research</h2>
        <div><h3>VIT-AP University</h3><p>B.Tech in Computer Science and Engineering, specializing in AI and machine learning · 2021–2025 · CGPA 8.8/10.</p>
          <p>My IEEE publication explores early skin cancer identification using 3D total body photography. I also led the university CSI club’s development team.</p>
        </div>
      </section>
      <section className="band">
        <h2>Certifications</h2>
        <div>
          {certificates.map(c => (
            <ImageViewer key={c.img} src={c.img} title={c.title} label={c.title} issuer={c.org} />
          ))}
        </div>
      </section>
    </div>
  )
}

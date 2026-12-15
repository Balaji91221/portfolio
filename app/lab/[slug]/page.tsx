import Link from "next/link"
import { notFound } from "next/navigation"
import { labs } from "@/lib/labs"
import { Simulation } from "@/components/simulation"
import "./lab.css"

type Props = { params: { slug: string } }
export const generateStaticParams = () => labs.map(({ slug }) => ({ slug }))
export const dynamicParams = false

function findLab(slug: string) {
  return labs.find(lab => lab.slug === slug) ?? notFound()
}

export function generateMetadata({ params }: Props) {
  const lab = findLab(params.slug)
  const title = lab.title + " · AI Systems Lab"
  const description = lab.project.summary
  return { title, description, alternates: { canonical: "/lab/" + lab.slug },
    openGraph: { title, description, images: ["/opengraph-image"] },
    twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] } }
}

export default function LabPage({ params }: Props) {
  const lab = findLab(params.slug)
  return (
    <div className="shell lab">
      <p className="kicker">AI Systems Lab</p>
      <h1>{lab.title}</h1>
      <nav aria-label="Simulations">
        {labs.map(item => (
          <Link href={"/lab/" + item.slug} key={item.slug} aria-current={lab === item ? "page" : undefined}>
            {item.name}
          </Link>
        ))}
      </nav>
      <Simulation key={lab.slug} lab={lab} />
      <section className="band">
        <div>
          <p className="kicker">{lab.slug === "agents" ? "Independent work" : "Samco Securities"}</p>
          <h2>{lab.project.title}</h2>
          <p>{lab.project.stack}</p>
        </div>
        <div>
          <p className="lead">{lab.project.summary}</p>
          <p>{lab.project.detail}</p>
          <h3>Engineering trade-off</h3>
          <p>{lab.tradeoff}</p>
          <Link href={lab.slug === "agents" ? "/projects" : "/experience"}>Explore related work →</Link>
        </div>
      </section>
    </div>
  )
}

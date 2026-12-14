import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="shell py-12">
        <div className="flex flex-wrap items-center justify-between gap-5">
          <Link href="/contact" className="text-2xl font-semibold">Get in touch</Link>
          <a href="mailto:kbalaji15j@gmail.com">kbalaji15j@gmail.com</a>
        </div>
        <div className="mt-8 flex flex-wrap justify-between gap-5 text-sm text-muted-foreground">
          <span>© {new Date().getFullYear()} Kelavath Balaji Naik</span>
          <div className="flex flex-wrap gap-5">
            <a href="https://github.com/Balaji91221">GitHub</a>
            <a href="https://www.linkedin.com/in/kelavathbalajinaik/">LinkedIn</a>
            <a href="https://x.com/KkBalaji91221">X</a>
            <a href="/resume.pdf" download>Résumé</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

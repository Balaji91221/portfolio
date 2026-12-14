"use client"

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="shell inner pb-20" role="alert">
      <h1>Page unavailable</h1>
      <button className="action primary" onClick={reset}>Try again</button>
    </div>
  )
}

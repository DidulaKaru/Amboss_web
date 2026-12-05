import type { ReactNode } from 'react'

type PolicyLayoutProps = {
  id: string
  title: string
  lastUpdated: string
  children: ReactNode
}

// Shared wrapper for the three legal pages. Styling lives in index.css (.policy-*).
export default function PolicyLayout({ id, title, lastUpdated, children }: PolicyLayoutProps) {
  return (
    <main className="policy-page" id={id}>
      <article className="policy-container">
        <header className="policy-header">
          <h1>{title}</h1>
          <p className="policy-updated"><strong>Last Updated:</strong> {lastUpdated}</p>
        </header>
        {children}
      </article>
    </main>
  )
}

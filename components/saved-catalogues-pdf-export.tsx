'use client'

import { useEffect, useMemo, useState } from 'react'
import { Download } from 'lucide-react'
import type { CatalogueEntry } from '@/lib/queries'

const BOOKMARKS_KEY = 'mcc:bookmarked-catalogues'
const LABELS_KEY = 'mcc:bookmark-labels'
const MEMOS_KEY = 'mcc:bookmark-memos'

const FLOORPLANS: Record<string, string> = {
  'anime-fest-2026': '/events/anime-fest-2026-floorplan.png',
  'otakyun-2026': '/events/otakyun-2026-floorplan.jpg',
  'vax-2026': '/events/vax-2026-floorplan.png',
  'yume-acg-2026': '/events/yume-acg-2026-floorplan.png',
  'acg-matsuri-2026': '/events/acg-matsuri-2026-floorplan.png',
  'acg-mart-2026-3': '/events/acg-mart-2026-3-floorplan.png',
  'comic-fiesta-2026': '/events/comic-fiesta-2026-floorplan.webp',
  'hobbycon-2026': '/events/hobbycon-2026-floorplan.jpeg',
  'mahoumeki-2026': '/events/mahoumeki-2026-floorplan.jpg',
}

function readStorage<T>(key: string, fallback: T): T {
  try { return JSON.parse(window.localStorage.getItem(key) ?? '') as T } catch { return fallback }
}

export function SavedCataloguesPdfExport({ entries, eventName }: { entries: readonly CatalogueEntry[]; eventName: string }) {
  const eventSlug = entries[0]?.eventSlug ?? ''
  const [savedKeys, setSavedKeys] = useState<string[]>([])
  const [labels, setLabels] = useState<Record<string, { name?: string }>>({})
  const [memos, setMemos] = useState<Record<string, string>>({})
  const [printing, setPrinting] = useState(false)
  const savedEntries = useMemo(() => entries.filter((entry) => savedKeys.includes(`${entry.eventSlug}:${entry.id}`)), [entries, savedKeys])

  useEffect(() => {
    const update = () => {
      setSavedKeys(readStorage<string[]>(BOOKMARKS_KEY, []))
      setLabels(readStorage<Record<string, { name?: string }>>(LABELS_KEY, {}))
      setMemos(readStorage<Record<string, string>>(MEMOS_KEY, {}))
    }
    update()
    window.addEventListener('storage', update)
    window.addEventListener('mcc:bookmarks-updated', update)
    window.addEventListener('focus', update)
    return () => {
      window.removeEventListener('storage', update)
      window.removeEventListener('mcc:bookmarks-updated', update)
      window.removeEventListener('focus', update)
    }
  }, [])

  const exportPdf = async () => {
    setPrinting(true)
    const previousTitle = document.title
    document.title = `${eventName} saved catalogues`
    await new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())))
    const images = [...document.querySelectorAll<HTMLImageElement>('#mcc-saved-catalogues-print img')]
    await Promise.all(images.map((image) => image.decode().catch(() => undefined)))
    const cleanup = () => {
      document.title = previousTitle
      setPrinting(false)
      window.removeEventListener('afterprint', cleanup)
    }
    window.addEventListener('afterprint', cleanup)
    window.print()
    window.setTimeout(cleanup, 60_000)
  }

  if (!eventSlug) return null
  const floorplan = FLOORPLANS[eventSlug]

  return <>
    <div className="flex flex-wrap items-center gap-3 rounded-xl border border-border bg-card p-4">
      <button type="button" disabled={savedEntries.length === 0} onClick={() => void exportPdf()} className="inline-flex min-h-10 items-center gap-2 rounded-full bg-foreground px-4 py-2 text-sm font-semibold text-background disabled:cursor-not-allowed disabled:opacity-50">
        <Download className="size-4" aria-hidden="true" /> Export saved catalogues as PDF ({savedEntries.length})
      </button>
      <p className="text-sm text-muted-foreground">Includes this event&apos;s floorplan, saved booth details, notes, and clickable catalogue links.</p>
    </div>
    <article id="mcc-saved-catalogues-print" className={printing ? 'mcc-pdf-printing' : 'mcc-pdf-print-hidden'} aria-hidden={!printing}>
      <header className="mcc-pdf-header">
        <h1>{eventName} · Saved Catalogues</h1>
        <p>{savedEntries.length} saved {savedEntries.length === 1 ? 'catalogue' : 'catalogues'} · Exported from Malaysia Convention Catalogue</p>
      </header>
      {floorplan ? <section className="mcc-pdf-map">
        <h2>{eventName} floorplan</h2>
        <img src={floorplan} alt={`${eventName} floorplan`} />
        <p>Saved booths are listed on the following page. Match each booth number to the labels printed on this floorplan.</p>
      </section> : <p className="mcc-pdf-no-map">A floorplan image is not available for this event.</p>}
      <section className="mcc-pdf-list">
        <h2>Your saved catalogues</h2>
        {savedEntries.length === 0 ? <p>No saved catalogues for this event yet.</p> : <ol>
          {savedEntries.map((entry) => {
            const key = `${entry.eventSlug}:${entry.id}`
            const links = [...entry.instagramPosts, ...entry.catalogueLinks, ...entry.catalogueFileUrls]
            return <li key={key}>
              <h3>{entry.booth || 'Pick-up'} · {entry.artistName}</h3>
              {labels[key]?.name && <p><strong>Label:</strong> {labels[key]?.name}</p>}
              {memos[key]?.trim() && <p className="mcc-pdf-note"><strong>Note:</strong> {memos[key]}</p>}
              {entry.fandoms.length > 0 && <p><strong>Fandoms:</strong> {entry.fandoms.join(', ')}</p>}
              {entry.merchTypes.length > 0 && <p><strong>Merch:</strong> {entry.merchTypes.join(', ')}</p>}
              {entry.pickupNote && <p><strong>Catalogue note:</strong> {entry.pickupNote}</p>}
              {entry.artistInstagrams.length > 0 && <p><strong>Instagram:</strong> {entry.artistInstagrams.map((handle, index) => <span key={handle}>{index > 0 ? ', ' : ''}<a href={`https://www.instagram.com/${handle.replace(/^@/, '')}/`}>@{handle.replace(/^@/, '')}</a></span>)}</p>}
              {links.length > 0 && <div><strong>Catalogue links:</strong><ul>{links.map((url, index) => <li key={`${url}-${index}`}><a href={url}>{url}</a></li>)}</ul></div>}
            </li>
          })}
        </ol>}
      </section>
    </article>
  </>
}

'use client'

import Image from 'next/image'
import { useSavedCatalogueKeys } from '@/lib/use-saved-catalogue-keys'
import type { CatalogueEntry } from '@/lib/queries'

type BoothSpot = { booth: string; x: number; y: number; width: number; height: number }

// Coordinates follow the printed A01–A33 tiles on the left side of the supplied floorplan.
const boothSpots: BoothSpot[] = [
  ...Array.from({ length: 16 }, (_, index) => {
    const number = index + 1
    const row = number <= 8 ? 8 - number : number - 9
    return {
      booth: `A${String(number).padStart(2, '0')}`,
      x: number <= 8 ? 385 : 347,
      // The lower four rows have a larger printed gap after A12/A05.
      y: 261 + row * 34 + (row >= 4 ? 12 : 0),
      width: 29,
      height: 30,
    }
  }),
  ...Array.from({ length: 16 }, (_, index) => {
    const number = index + 17
    const onLeft = number >= 25
    const row = onLeft ? number - 25 : 24 - number
    return {
      booth: `A${String(number).padStart(2, '0')}`,
      x: onLeft ? 251 : 288,
      // The source plan inserts a larger gap before A29/A20 and the remaining lower rows.
      y: 144 + row * 34 + (row >= 4 ? 12 : 0),
      width: 29,
      height: 30,
    }
  }),
  { booth: 'A33', x: 171, y: 433, width: 46, height: 47 },
]

function findCatalogue(booth: string, entries: readonly CatalogueEntry[]) {
  return entries.find((entry) => {
    const codes = [...entry.booth.matchAll(/\bA\s*[-–—]?\s*0*(\d{1,2})(?!\d)/gi)]
      .map((match) => `A${String(Number(match[1])).padStart(2, '0')}`)
    return codes.includes(booth)
  })
}

export function Hobbycon2026Floorplan({ entries }: { entries: readonly CatalogueEntry[] }) {
  const savedCatalogueKeys = useSavedCatalogueKeys()
  return (
    <div className="overflow-visible rounded-2xl border border-border bg-white shadow-sm">
      <div data-floorplan-canvas className="relative aspect-[2048/1282] w-full">
        <Image
          src="/events/hobbycon-2026-floorplan.jpeg"
          alt="Hobbycon 2026 event floor plan showing Arts and Crafts booths A01 to A33"
          fill
          sizes="(max-width: 1152px) 100vw, 1152px"
          className="object-fill"
        />
        <svg viewBox="0 0 2048 1282" preserveAspectRatio="none" className="absolute inset-0 size-full" role="group" aria-label="Hobbycon 2026 interactive Artist Alley booth map">
          {boothSpots.map((spot) => {
            const entry = findCatalogue(spot.booth, entries)
            const isBookmarked = Boolean(entry && savedCatalogueKeys.has(`${entry.eventSlug}:${entry.id}`))
            // Keep the visible frame just inside the printed booth tile; the SVG link itself
            // retains the full tile-sized hit target for easier clicking.
            const rect = { x: spot.x + 2, y: spot.y + 2, width: spot.width - 4, height: spot.height - 4 }
            return entry ? (
              <a key={spot.booth} href={`/events/${entry.eventSlug}/catalogues/${entry.id}`} aria-label={`${spot.booth}: ${entry.artistName}${isBookmarked ? ", saved catalogue" : ""}, preview catalogue`}>
                <title>{`${spot.booth} · ${entry.artistName} — preview catalogue`}</title>
                <rect {...rect} className={isBookmarked ? "fill-emerald-500/70 stroke-emerald-950 transition-colors hover:fill-emerald-400/80 focus:fill-emerald-400/80" : "fill-amber-300/20 stroke-amber-100 transition-colors hover:fill-amber-200/55 focus:fill-amber-200/55"} strokeWidth="1.5" />
              </a>
            ) : (
              <g key={spot.booth} aria-label={`${spot.booth}: catalogue not listed yet`}>
                <title>{`${spot.booth} — catalogue not listed yet`}</title>
                <rect {...rect} fill="transparent" />
              </g>
            )
          })}
        </svg>
      </div>
      <div className="sr-only" aria-live="polite">Saved catalogues are highlighted green on this floorplan.</div>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border px-4 py-3 text-sm text-muted-foreground">
        <span className="inline-flex items-center gap-2"><span className="size-3 rounded-sm border-2 border-emerald-950 bg-emerald-500" aria-hidden="true" /> Saved catalogue</span>
        <span className="inline-flex items-center gap-2"><span className="size-3 rounded-sm border-2 border-amber-200 bg-amber-300/30" aria-hidden="true" /> Catalogue listed — click the booth</span>
        <span className="inline-flex items-center gap-2"><span className="size-3 rounded-sm bg-gray-400" aria-hidden="true" /> Catalogue not listed yet</span>
      </div>
    </div>
  )
}

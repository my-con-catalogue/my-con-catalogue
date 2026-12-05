'use client'

import { useEffect, useRef, useState } from 'react'

const VIEWED_STORAGE_KEY = 'mcc:viewed-catalogues'

export function CatalogueViewTracker({ catalogueKey }: { catalogueKey: string }) {
  const visitRef = useRef<{ catalogueKey: string; wasNew: boolean } | null>(null)
  const [isNew, setIsNew] = useState(false)

  useEffect(() => {
    try {
      const stored = JSON.parse(window.localStorage.getItem(VIEWED_STORAGE_KEY) ?? '[]')
      const viewed = new Set(Array.isArray(stored) ? stored.filter((item): item is string => typeof item === 'string') : [])
      if (visitRef.current?.catalogueKey !== catalogueKey) {
        visitRef.current = { catalogueKey, wasNew: !viewed.has(catalogueKey) }
      }
      setIsNew(visitRef.current.wasNew)
      viewed.add(catalogueKey)
      window.localStorage.setItem(VIEWED_STORAGE_KEY, JSON.stringify([...viewed]))
      window.dispatchEvent(new Event('mcc:viewed-catalogues-updated'))
    } catch {
      // Viewed status is an enhancement; the catalogue page remains usable without storage.
      setIsNew(false)
    }
  }, [catalogueKey])

  return isNew ? <span className="mt-2 inline-flex w-fit items-center rounded-full border border-rose-200 bg-rose-50 px-2.5 py-1 text-xs font-extrabold uppercase tracking-wider text-rose-800">New</span> : null
}

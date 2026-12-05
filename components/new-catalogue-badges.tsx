'use client'

import { useEffect, useState } from 'react'
import type { CatalogueEntry } from '@/lib/queries'

const SESSION_STARTED_KEY = 'mcc:new-badge-session-started'
const SESSION_BADGES_KEY = 'mcc:new-catalogue-badges'
const REVISIONS_KEY = 'mcc:catalogue-revisions'
const STATUS_EVENT = 'mcc:new-catalogue-badges-updated'
const BADGE_TTL_MS = 2 * 60 * 60 * 1000

type RevisionMap = Record<string, Record<string, string>>
type BadgeMap = Record<string, string>

function readObject<T extends Record<string, unknown>>(storage: Storage, key: string): T {
  try {
    const value: unknown = JSON.parse(storage.getItem(key) ?? '{}')
    return value && typeof value === 'object' && !Array.isArray(value) ? value as T : {} as T
  } catch {
    return {} as T
  }
}

function revisionFor(entry: CatalogueEntry) {
  const source = JSON.stringify(entry)
  let hash = 2166136261
  for (let index = 0; index < source.length; index++) {
    hash ^= source.charCodeAt(index)
    hash = Math.imul(hash, 16777619)
  }
  return (hash >>> 0).toString(36)
}

export function readNewCatalogueKeys() {
  if (typeof window === 'undefined') return new Set<string>()
  const startedAt = Number(window.sessionStorage.getItem(SESSION_STARTED_KEY))
  if (!startedAt || Date.now() - startedAt >= BADGE_TTL_MS) return new Set<string>()
  return new Set(Object.keys(readObject<BadgeMap>(window.sessionStorage, SESSION_BADGES_KEY)))
}

function announceBadgeChange() {
  window.dispatchEvent(new Event(STATUS_EVENT))
}

export function NewCatalogueBadgeSession() {
  useEffect(() => {
    const now = Date.now()
    let startedAt = Number(window.sessionStorage.getItem(SESSION_STARTED_KEY))
    if (!startedAt) {
      startedAt = now
      window.sessionStorage.setItem(SESSION_STARTED_KEY, String(startedAt))
    }
    const expire = () => {
      if (Date.now() - startedAt < BADGE_TTL_MS) return
      window.sessionStorage.removeItem(SESSION_BADGES_KEY)
      announceBadgeChange()
    }
    const timeout = window.setTimeout(expire, Math.max(0, startedAt + BADGE_TTL_MS - now))
    window.addEventListener('pageshow', expire)
    return () => {
      window.clearTimeout(timeout)
      window.removeEventListener('pageshow', expire)
    }
  }, [])
  return null
}

export function NewCatalogueBadgeTracker({ entries }: { entries: readonly CatalogueEntry[] }) {
  useEffect(() => {
    const startedAt = Number(window.sessionStorage.getItem(SESSION_STARTED_KEY))
    const activeSession = startedAt > 0 && Date.now() - startedAt < BADGE_TTL_MS
    const revisions = readObject<RevisionMap>(window.localStorage, REVISIONS_KEY)
    const badges = activeSession ? readObject<BadgeMap>(window.sessionStorage, SESSION_BADGES_KEY) : {}
    const eventSlug = entries[0]?.eventSlug
    if (!eventSlug) return
    const previous = revisions[eventSlug]
    const current: Record<string, string> = {}
    for (const entry of entries) {
      const key = `${entry.eventSlug}:${entry.id}`
      const revision = revisionFor(entry)
      current[key] = revision
      if (previous && previous[key] !== revision && activeSession) badges[key] = revision
    }
    revisions[eventSlug] = current
    window.localStorage.setItem(REVISIONS_KEY, JSON.stringify(revisions))
    if (activeSession) window.sessionStorage.setItem(SESSION_BADGES_KEY, JSON.stringify(badges))
    window.setTimeout(announceBadgeChange, 0)
  }, [entries])
  return null
}

export function ClearNewCatalogueBadgeOnView({ catalogueKey }: { catalogueKey: string }) {
  useEffect(() => {
    const badges = readObject<BadgeMap>(window.sessionStorage, SESSION_BADGES_KEY)
    if (!Object.hasOwn(badges, catalogueKey)) return
    delete badges[catalogueKey]
    window.sessionStorage.setItem(SESSION_BADGES_KEY, JSON.stringify(badges))
    window.setTimeout(announceBadgeChange, 0)
  }, [catalogueKey])
  return null
}

export function NewCatalogueBadge({ catalogueKey }: { catalogueKey: string }) {
  const [isNew, setIsNew] = useState(false)
  useEffect(() => {
    const sync = () => setIsNew(readNewCatalogueKeys().has(catalogueKey))
    sync()
    window.addEventListener(STATUS_EVENT, sync)
    return () => window.removeEventListener(STATUS_EVENT, sync)
  }, [catalogueKey])
  return isNew ? <span className="inline-flex shrink-0 items-center rounded-full bg-red-600 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-white">New</span> : null
}

'use client'

import { useEffect, useState } from 'react'

const BOOKMARKS_KEY = 'mcc:bookmarked-catalogues'
const BOOKMARKS_UPDATED_EVENT = 'mcc:bookmarks-updated'

function readSavedCatalogueKeys() {
  try {
    const value: unknown = JSON.parse(window.localStorage.getItem(BOOKMARKS_KEY) ?? '[]')
    return new Set(Array.isArray(value) ? value.filter((key): key is string => typeof key === 'string') : [])
  } catch {
    return new Set<string>()
  }
}

export function useSavedCatalogueKeys() {
  const [savedKeys, setSavedKeys] = useState<Set<string>>(() => new Set())

  useEffect(() => {
    const sync = () => setSavedKeys(readSavedCatalogueKeys())
    sync()
    window.addEventListener('storage', sync)
    window.addEventListener('pageshow', sync)
    window.addEventListener('focus', sync)
    window.addEventListener(BOOKMARKS_UPDATED_EVENT, sync)
    return () => {
      window.removeEventListener('storage', sync)
      window.removeEventListener('pageshow', sync)
      window.removeEventListener('focus', sync)
      window.removeEventListener(BOOKMARKS_UPDATED_EVENT, sync)
    }
  }, [])

  return savedKeys
}

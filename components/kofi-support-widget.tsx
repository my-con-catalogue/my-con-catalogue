'use client'

import { useCallback, useRef } from 'react'
import Script from 'next/script'

declare global {
  interface Window {
    kofiWidgetOverlay?: {
      draw: (username: string, options: Record<string, string>) => void
    }
  }
}

export function KofiSupportWidget() {
  const initialized = useRef(false)
  const initializeWidget = useCallback(() => {
    if (initialized.current || !window.kofiWidgetOverlay) return
    initialized.current = true
    window.kofiWidgetOverlay.draw('myconcatalogue', {
      type: 'floating-chat',
      'floating-chat.donateButton.text': 'Support me',
      'floating-chat.donateButton.background-color': '#323842',
      'floating-chat.donateButton.text-color': '#fff',
    })
  }, [])

  return (
    <Script
      src="https://storage.ko-fi.com/cdn/scripts/overlay-widget.js"
      strategy="afterInteractive"
      onReady={initializeWidget}
    />
  )
}

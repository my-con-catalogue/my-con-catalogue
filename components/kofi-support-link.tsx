import { Coffee, Heart } from 'lucide-react'

export function KoFiSupportLink() {
  return (
    <a
      href="https://ko-fi.com/myconcatalogue"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Support MYCC on Ko-fi (opens in a new tab)"
      className="fixed bottom-6 left-6 z-40 inline-flex items-center gap-3 rounded-full bg-[#323842] px-5 py-3 text-base font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#252a32] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff5e5b] focus-visible:ring-offset-2"
    >
      <span className="relative inline-flex" aria-hidden="true">
        <Coffee className="size-7" />
        <Heart className="absolute left-[7px] top-[8px] size-3 fill-[#ff5e5b] text-[#ff5e5b]" />
      </span>
      Support me
    </a>
  )
}

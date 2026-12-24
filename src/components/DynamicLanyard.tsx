import { lazy, Suspense, useEffect, useState } from 'react'

const Lanyard = lazy(() => import('./Lanyard'))

const svgImage = (back = false) => {
  const body = back
    ? `<text x="512" y="660" text-anchor="middle" fill="#F5F5F0" font-size="52" font-family="Arial" font-weight="700">Reza Practika</text><text x="512" y="730" text-anchor="middle" fill="#A8ADA3" font-size="28" font-family="Arial">Informatika / Polije</text><text x="512" y="850" text-anchor="middle" fill="#8CB31D" font-size="30" font-family="Arial">github.com/rezapratickaa</text>`
    : `<text x="512" y="390" text-anchor="middle" fill="#8CB31D" font-size="180" font-family="Arial" font-weight="700">RP</text><text x="512" y="700" text-anchor="middle" fill="#F5F5F0" font-size="52" font-family="Arial" font-weight="700">Reza Practika</text><text x="512" y="770" text-anchor="middle" fill="#A8ADA3" font-size="28" font-family="Arial">Informatika / Polije</text>`
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1440"><rect width="1024" height="1440" rx="48" fill="#1B1F1A"/><rect x="36" y="36" width="952" height="1368" rx="34" fill="none" stroke="#8CB31D" stroke-width="8"/><text x="70" y="110" fill="#8CB31D" font-size="30" font-family="Arial" font-weight="700">GHOGO.</text>${body}</svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

function StaticCard() {
  return <div className="identity-card" aria-label="Kartu identitas statis Reza Practika">
    <div className="card-topline"><span>GHOGO.</span><span>RP / 01</span></div>
    <div className="portrait-placeholder" role="img" aria-label="Placeholder foto Reza Practika dengan inisial RP">RP</div>
    <div className="card-bottomline"><strong>Reza Practika</strong><span>Informatika / Polije</span></div>
  </div>
}

export default function DynamicLanyard() {
  const [fallback, setFallback] = useState(true)
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const small = window.matchMedia('(max-width: 640px)').matches
    const weak = (navigator.hardwareConcurrency || 4) <= 2
    setFallback(reduced || small || weak || !('WebGLRenderingContext' in window))
  }, [])

  if (fallback) return <StaticCard />
  return <Suspense fallback={<StaticCard />}><Lanyard frontImage={svgImage()} backImage={svgImage(true)} cardColor="#1B1F1A" strapColor="#2D3F0E" strapWidth={0.62} /></Suspense>
}

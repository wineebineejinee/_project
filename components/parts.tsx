'use client'

import { useEffect, useRef, useState } from 'react'

export function Meme({ text, invert = false }: { text: string; invert?: boolean }) {
  return (
    <p className="meme-wrap">
      <span className={invert ? 'meme meme-invert' : 'meme'}>{text}</span>
    </p>
  )
}

export function Progress({ value, label }: { value: number; label: string }) {
  return (
    <div
      className="progress"
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={value}
    >
      <span style={{ width: `${value}%` }} />
    </div>
  )
}

export function ScreenTitle({ children }: { children: React.ReactNode }) {
  return <h1 className="screen-title">{children}</h1>
}

export function CharacterImg({
  src,
  file,
  alt,
  height,
}: {
  src: string
  file: string
  alt: string
  height: number
}) {
  const ref = useRef<HTMLImageElement>(null)
  const [missing, setMissing] = useState(false)

  useEffect(() => {
    setMissing(false)
    const img = ref.current
    if (img && img.complete && img.naturalWidth === 0) setMissing(true)
  }, [src])

  if (missing) {
    return (
      <div
        className="img-missing"
        style={{ height, width: Math.round(height * 0.6) }}
        role="img"
        aria-label={alt}
      >
        {file}
      </div>
    )
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={ref}
      src={src}
      alt={alt}
      style={{ height }}
      className="char-img"
      onError={() => setMissing(true)}
    />
  )
}

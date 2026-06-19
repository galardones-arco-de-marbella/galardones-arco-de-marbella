"use client"

import { useEffect, useState } from "react"

function getRemaining(target: string) {
  const diff = new Date(target).getTime() - Date.now()
  const clamp = Math.max(diff, 0)
  return {
    dias: Math.floor(clamp / (1000 * 60 * 60 * 24)),
    horas: Math.floor((clamp / (1000 * 60 * 60)) % 24),
    minutos: Math.floor((clamp / (1000 * 60)) % 60),
    segundos: Math.floor((clamp / 1000) % 60),
  }
}

export function Countdown({ target }: { target: string }) {
  const [time, setTime] = useState(() => getRemaining(target))
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const id = setInterval(() => setTime(getRemaining(target)), 1000)
    return () => clearInterval(id)
  }, [target])

  const units: { label: string; value: number }[] = [
    { label: "Días", value: time.dias },
    { label: "Horas", value: time.horas },
    { label: "Minutos", value: time.minutos },
    { label: "Segundos", value: time.segundos },
  ]

  return (
    <div className="grid grid-cols-4 gap-2 sm:gap-4">
      {units.map((u) => (
        <div
          key={u.label}
          className="glass flex flex-col items-center justify-center rounded-2xl px-2 py-4 sm:px-4 sm:py-6"
        >
          <span className="gold-text font-serif text-3xl font-bold tabular-nums sm:text-5xl">
            {mounted ? String(u.value).padStart(2, "0") : "--"}
          </span>
          <span className="mt-1 text-[10px] uppercase tracking-[0.25em] text-muted-foreground sm:text-xs">
            {u.label}
          </span>
        </div>
      ))}
    </div>
  )
}

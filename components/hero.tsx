import { Countdown } from "./countdown"
import { NEXT_GALA } from "@/lib/data"
import { MapPin, CalendarDays } from "lucide-react"

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      {/* Imagen de fondo */}
      <div className="absolute inset-0">
        <img
          src="/hero-bg.png"
          alt="Alfombra roja de la gala Galardones Arco de Marbella"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-28 pb-16 lg:px-8">
        <div className="max-w-3xl">
          <div className="animate-fade-up mb-6 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            <span className="text-xs uppercase tracking-[0.3em] text-primary">
              {NEXT_GALA.edition} · {new Date(NEXT_GALA.date).getFullYear()}
            </span>
          </div>

          <h1 className="animate-fade-up font-serif text-5xl font-bold leading-[1.05] text-balance text-foreground sm:text-6xl lg:text-7xl">
            Galardones <span className="gold-text">Arco de Marbella</span>
          </h1>

          <p className="animate-fade-up mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            La gala que ilumina la Costa del Sol. Una noche de elegancia, talento
            y emoción que reconoce a quienes hacen brillar a Marbella ante el
            mundo.
          </p>

          <div className="animate-fade-up mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <span className="inline-flex items-center gap-2 text-sm text-foreground">
              <CalendarDays size={16} className="text-primary" />
              {NEXT_GALA.dateLabel}
            </span>
            <span className="hidden h-4 w-px bg-border sm:block" />
            <span className="inline-flex items-center gap-2 text-sm text-foreground">
              <MapPin size={16} className="text-primary" />
              {NEXT_GALA.venue}
            </span>
          </div>

          {/* Cuenta atrás */}
          <div className="animate-fade-up mt-10 max-w-lg">
            <p className="mb-3 text-xs uppercase tracking-[0.3em] text-muted-foreground">
              La próxima gala comienza en
            </p>
            <Countdown target={NEXT_GALA.date} />
          </div>

          <div className="animate-fade-up mt-10 flex flex-wrap gap-4">
            <a
              href="#galardonados"
              className="rounded-full bg-primary px-7 py-3 text-sm font-medium text-primary-foreground transition-transform hover:scale-105"
            >
              Ver galardonados
            </a>
            <a
              href="#ediciones"
              className="rounded-full gold-border px-7 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
            >
              Ediciones anteriores
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-[10px] uppercase tracking-[0.4em] text-muted-foreground">
        Marbella · Costa del Sol
      </div>
    </section>
  )
}

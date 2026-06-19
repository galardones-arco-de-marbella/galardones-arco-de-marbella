"use client"

import { useMemo, useState } from "react"
import { Search, Award, X } from "lucide-react"
import { SectionHeading } from "./section-heading"
import { WINNERS, CATEGORIES, YEARS, type Winner } from "@/lib/data"

export function Winners() {
  const [query, setQuery] = useState("")
  const [year, setYear] = useState<number | "all">("all")
  const [category, setCategory] = useState<string>("all")

  const filtered = useMemo(() => {
    return WINNERS.filter((w) => {
      const matchesQuery =
        query.trim() === "" ||
        w.name.toLowerCase().includes(query.toLowerCase()) ||
        w.award.toLowerCase().includes(query.toLowerCase()) ||
        w.category.toLowerCase().includes(query.toLowerCase())
      const matchesYear = year === "all" || w.year === year
      const matchesCategory = category === "all" || w.category === category
      return matchesQuery && matchesYear && matchesCategory
    })
  }, [query, year, category])

  const hasFilters = query !== "" || year !== "all" || category !== "all"

  const reset = () => {
    setQuery("")
    setYear("all")
    setCategory("all")
  }

  return (
    <section id="galardonados" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="El palmarés"
          title="Galardonados"
          subtitle="Figuras que han dejado huella en la historia de Marbella. Busca por nombre o filtra por año y categoría."
        />

        {/* Buscador y filtros */}
        <div className="glass mt-12 rounded-2xl p-4 sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
            <div className="relative flex-1">
              <Search
                size={18}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar galardonado, premio o categoría..."
                aria-label="Buscar galardonado"
                className="w-full rounded-xl border border-border bg-input/60 py-3 pl-11 pr-4 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary"
              />
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <select
                value={year}
                onChange={(e) =>
                  setYear(e.target.value === "all" ? "all" : Number(e.target.value))
                }
                aria-label="Filtrar por año"
                className="rounded-xl border border-border bg-input/60 px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-primary"
              >
                <option value="all">Todos los años</option>
                {YEARS.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                aria-label="Filtrar por categoría"
                className="rounded-xl border border-border bg-input/60 px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-primary"
              >
                <option value="all">Todas las categorías</option>
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>

              {hasFilters && (
                <button
                  onClick={reset}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-3 text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  <X size={15} /> Limpiar
                </button>
              )}
            </div>
          </div>

          <p className="mt-4 text-xs text-muted-foreground">
            {filtered.length}{" "}
            {filtered.length === 1 ? "galardonado encontrado" : "galardonados encontrados"}
          </p>
        </div>

        {/* Resultados */}
        {filtered.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((w) => (
              <WinnerCard key={w.id} winner={w} />
            ))}
          </div>
        ) : (
          <div className="glass mt-10 flex flex-col items-center rounded-2xl px-6 py-16 text-center">
            <Award size={32} className="text-primary" />
            <p className="mt-4 font-serif text-xl text-foreground">
              No se han encontrado galardonados
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Prueba a ajustar la búsqueda o los filtros seleccionados.
            </p>
          </div>
        )}
      </div>
    </section>
  )
}

function WinnerCard({ winner }: { winner: Winner }) {
  return (
    <article className="group relative overflow-hidden rounded-2xl glass transition-transform duration-500 hover:-translate-y-1">
      <div className="relative aspect-[4/5] overflow-hidden">
        <img
          src={winner.image || "/placeholder.svg"}
          alt={`${winner.name}, galardonado en la categoría ${winner.category}`}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        <div className="absolute left-4 top-4 flex gap-2">
          <span className="rounded-full glass-strong px-3 py-1 text-[11px] font-medium text-primary">
            {winner.category}
          </span>
          <span className="rounded-full glass-strong px-3 py-1 text-[11px] font-medium text-foreground">
            {winner.year}
          </span>
        </div>
      </div>
      <div className="relative -mt-16 p-6">
        <div className="mb-3 inline-flex items-center gap-2 text-primary">
          <Award size={16} />
          <span className="text-xs uppercase tracking-wider">{winner.award}</span>
        </div>
        <h3 className="font-serif text-2xl font-bold text-foreground">
          {winner.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {winner.description}
        </p>
      </div>
    </article>
  )
}

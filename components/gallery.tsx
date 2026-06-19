"use client"

import { useState } from "react"
import { X } from "lucide-react"
import { SectionHeading } from "./section-heading"
import { GALLERY, type GalleryItem } from "@/lib/data"

export function Gallery() {
  const [active, setActive] = useState<GalleryItem | null>(null)

  return (
    <section id="galeria" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Recuerdos"
          title="Galería"
          subtitle="Los mejores momentos de la alfombra roja, las entregas y las celebraciones de cada edición."
        />

        <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
          {GALLERY.map((item, i) => (
            <button
              key={item.id}
              onClick={() => setActive(item)}
              className={`group relative overflow-hidden rounded-2xl ${
                i === 0 || i === 5 ? "md:row-span-2" : ""
              } ${i === 0 ? "aspect-[3/4]" : "aspect-square md:aspect-auto"}`}
            >
              <img
                src={item.image || "/placeholder.svg"}
                alt={`${item.caption} — edición ${item.year}`}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="absolute inset-x-0 bottom-0 translate-y-2 p-4 text-left opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <p className="text-sm font-medium text-foreground">{item.caption}</p>
                <p className="text-xs text-primary">{item.year}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {active && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-background/90 p-4 backdrop-blur-md"
          onClick={() => setActive(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            aria-label="Cerrar imagen"
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full glass-strong text-foreground"
            onClick={() => setActive(null)}
          >
            <X size={20} />
          </button>
          <figure
            className="max-h-[85vh] max-w-4xl overflow-hidden rounded-2xl gold-border"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={active.image || "/placeholder.svg"}
              alt={`${active.caption} — edición ${active.year}`}
              className="max-h-[80vh] w-full object-contain"
            />
            <figcaption className="glass-strong flex items-center justify-between px-5 py-3">
              <span className="text-sm text-foreground">{active.caption}</span>
              <span className="text-sm text-primary">{active.year}</span>
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  )
}

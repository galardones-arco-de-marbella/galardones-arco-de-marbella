import { SectionHeading } from "./section-heading"
import { PERFORMANCES } from "@/lib/data"
import { Music } from "lucide-react"

export function Performances() {
  return (
    <section id="actuaciones" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="En directo"
          title="Actuaciones"
          subtitle="Música, danza y espectáculo en estado puro. Las actuaciones que han hecho vibrar a la gala."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PERFORMANCES.map((p) => (
            <article
              key={p.id}
              className="group relative aspect-[3/4] overflow-hidden rounded-2xl"
            >
              <img
                src={p.image || "/placeholder.svg"}
                alt={`${p.artist}, ${p.act} en la gala`}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <span className="inline-flex items-center gap-1.5 rounded-full glass-strong px-3 py-1 text-[11px] text-primary">
                  <Music size={12} /> {p.year}
                </span>
                <h3 className="mt-3 font-serif text-xl font-bold text-foreground">
                  {p.artist}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">{p.act}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

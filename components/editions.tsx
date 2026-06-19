import { SectionHeading } from "./section-heading"
import { EDITIONS } from "@/lib/data"
import { MapPin, Users, CalendarDays } from "lucide-react"

export function Editions() {
  return (
    <section id="ediciones" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Nuestra historia"
          title="Ediciones"
          subtitle="Cada año, una nueva noche para recordar. Repasa las galas que han escrito la historia de los Galardones Arco de Marbella."
        />

        <div className="mt-14 space-y-6">
          {EDITIONS.map((e, i) => (
            <article
              key={e.id}
              className="group grid grid-cols-1 gap-0 overflow-hidden rounded-3xl glass lg:grid-cols-2"
            >
              <div
                className={`relative aspect-[16/10] overflow-hidden lg:aspect-auto ${
                  i % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <img
                  src={e.image || "/placeholder.svg"}
                  alt={`Gala ${e.title} de los Galardones Arco de Marbella en ${e.venue}`}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/70 to-transparent lg:bg-gradient-to-r" />
              </div>

              <div className="flex flex-col justify-center gap-5 p-8 lg:p-12">
                <span className="gold-text font-serif text-6xl font-bold leading-none">
                  {e.year}
                </span>
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-primary">
                    {e.title}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-bold text-foreground">
                    {e.highlight}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-2">
                    <CalendarDays size={15} className="text-primary" />
                    {e.date}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <MapPin size={15} className="text-primary" />
                    {e.venue}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Users size={15} className="text-primary" />
                    {e.attendees}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

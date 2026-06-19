import { SectionHeading } from "./section-heading"
import { Camera, Sparkles } from "lucide-react"

export function Photocall() {
  return (
    <section id="photocall" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl">
          <img
            src="/photocall.png"
            alt="Photocall oficial de los Galardones Arco de Marbella con invitados posando"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/40" />

          <div className="relative grid grid-cols-1 gap-8 p-8 sm:p-12 lg:grid-cols-2 lg:p-16">
            <div className="flex flex-col justify-center">
              <p className="text-xs uppercase tracking-[0.35em] text-primary">
                La imagen de la noche
              </p>
              <h2 className="mt-4 font-serif text-4xl font-bold text-balance text-foreground sm:text-5xl">
                El Photocall <span className="gold-text">oficial</span>
              </h2>
              <p className="mt-5 max-w-md leading-relaxed text-muted-foreground">
                El telón dorado donde las estrellas posan antes de la gala. Un
                escenario icónico que reúne a personalidades del cine, la música,
                la empresa y la cultura ante los flashes de los medios.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <div className="glass flex items-center gap-3 rounded-2xl px-5 py-4">
                  <Camera className="text-primary" size={22} />
                  <div>
                    <p className="font-serif text-2xl font-bold text-foreground">+50</p>
                    <p className="text-xs text-muted-foreground">Medios acreditados</p>
                  </div>
                </div>
                <div className="glass flex items-center gap-3 rounded-2xl px-5 py-4">
                  <Sparkles className="text-primary" size={22} />
                  <div>
                    <p className="font-serif text-2xl font-bold text-foreground">+600</p>
                    <p className="text-xs text-muted-foreground">Invitados de gala</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

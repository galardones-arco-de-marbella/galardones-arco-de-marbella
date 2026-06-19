import { Instagram, Facebook, Youtube, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="relative border-t border-border py-16">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full gold-border text-primary">
                <span className="font-serif text-lg">A</span>
              </span>
              <div className="flex flex-col leading-none">
                <span className="font-serif text-sm tracking-[0.25em] text-foreground">
                  GALARDONES
                </span>
                <span className="text-[10px] tracking-[0.35em] text-primary">
                  ARCO DE MARBELLA
                </span>
              </div>
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
              La gala que reconoce la excelencia, el talento y la elegancia en la
              Costa del Sol.
            </p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-primary">Navegación</p>
            <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
              <li><a href="#galardonados" className="transition-colors hover:text-primary">Galardonados</a></li>
              <li><a href="#ediciones" className="transition-colors hover:text-primary">Ediciones</a></li>
              <li><a href="#actuaciones" className="transition-colors hover:text-primary">Actuaciones</a></li>
              <li><a href="#galeria" className="transition-colors hover:text-primary">Galería</a></li>
            </ul>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-primary">Contacto</p>
            <a
              href="mailto:info@arcodemarbella.es"
              className="mt-5 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              <Mail size={15} /> info@arcodemarbella.es
            </a>
            <div className="mt-5 flex gap-3">
              {[Instagram, Facebook, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Red social"
                  className="flex h-10 w-10 items-center justify-center rounded-full gold-border text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Galardones Arco de Marbella. Todos los derechos reservados.</p>
          <p>Marbella · Costa del Sol · España</p>
        </div>
      </div>
    </footer>
  )
}

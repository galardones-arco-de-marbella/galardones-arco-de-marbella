"use client"

import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"

const LINKS = [
  { href: "#galardonados", label: "Galardonados" },
  { href: "#ediciones", label: "Ediciones" },
  { href: "#actuaciones", label: "Actuaciones" },
  { href: "#photocall", label: "Photocall" },
  { href: "#galeria", label: "Galería" },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "glass-strong py-3" : "py-5 bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 lg:px-8">
        <a href="#inicio" className="group flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full gold-border text-primary">
            <span className="font-serif text-lg leading-none">A</span>
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-serif text-sm tracking-[0.25em] text-foreground">
              GALARDONES
            </span>
            <span className="text-[10px] tracking-[0.35em] text-primary">
              ARCO DE MARBELLA
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm tracking-wide text-muted-foreground transition-colors hover:text-primary"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#galardonados"
            className="rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground transition-transform hover:scale-105"
          >
            Buscar galardonado
          </a>
        </div>

        <button
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-full gold-border text-primary md:hidden"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {open && (
        <div className="glass-strong mx-5 mt-3 flex flex-col gap-1 rounded-2xl p-4 md:hidden">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-4 py-3 text-sm text-foreground transition-colors hover:bg-secondary hover:text-primary"
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  )
}

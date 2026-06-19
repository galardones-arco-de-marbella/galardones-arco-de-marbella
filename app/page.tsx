import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { Winners } from "@/components/winners"
import { Editions } from "@/components/editions"
import { Performances } from "@/components/performances"
import { Photocall } from "@/components/photocall"
import { Gallery } from "@/components/gallery"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <Navbar />
      <Hero />
      <Winners />
      <Editions />
      <Performances />
      <Photocall />
      <Gallery />
      <Footer />
    </main>
  )
}

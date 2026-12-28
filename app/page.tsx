import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { Experience } from "@/components/experience"
import { Projects } from "@/components/projects"
import { Achievements } from "@/components/achievements"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import { getLiveStats } from "@/lib/live-stats"

export default async function Home() {
  const liveStats = await getLiveStats()

  return (
    <>
      <Navbar />
      <main>
        <Hero liveStats={liveStats} />
        <Experience />
        <Projects />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

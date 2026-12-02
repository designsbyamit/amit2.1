import HomeHero from '../components/home/HomeHero'
import HomeStatement from '../components/home/HomeStatement'
import HomeWork from '../components/home/HomeWork'
import HomeLead from '../components/home/HomeLead'
import HomeTestimonial from '../components/sections/HomeTestimonial'

/** The home page: who, what he stands for, the work, how he leads, what colleagues say. The previous home is at /home-classic. */
export default function Home() {
  return (
    <div className="voice-sans">
      <HomeHero />
      <HomeStatement />
      <HomeWork />
      <HomeLead />
      <HomeTestimonial />
    </div>
  )
}

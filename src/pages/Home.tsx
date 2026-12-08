import HomeHero from '../components/home/HomeHero'
import HomeWork from '../components/home/HomeWork'
import HomeLead from '../components/home/HomeLead'
import HomeTestimonial from '../components/sections/HomeTestimonial'
import HomeBrands from '../components/home/HomeBrands'
import HomeNext from '../components/home/HomeNext'

/** The home page: who, the work, how he leads, what colleagues say. The previous home is at /home-classic. */
export default function Home() {
  return (
    <div className="voice-sans">
      <HomeHero />
      <HomeWork />
      <HomeLead />
      <HomeBrands />
      <HomeTestimonial />
      <HomeNext />
    </div>
  )
}

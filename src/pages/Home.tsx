import HomeHero from '../components/home/HomeHero'
import HomeWork from '../components/home/HomeWork'
import HomeLead from '../components/home/HomeLead'
import HomeTestimonial from '../components/sections/HomeTestimonial'
import HomeResources from '../components/home/HomeResources'
import HomeBrands from '../components/home/HomeBrands'

/** The home page: who, the work, how he leads, what colleagues say. The previous home is at /home-classic. */
export default function Home() {
  return (
    <div className="voice-sans">
      <HomeHero />
      <HomeWork />
      <HomeLead />
      <HomeResources />
      <HomeBrands />
      <HomeTestimonial />
    </div>
  )
}

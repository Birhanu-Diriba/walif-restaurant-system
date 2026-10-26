import Hero from '../components/Hero'
import FeaturedDishes from '../components/FeaturedDishes'
import SpecialOffers from '../components/SpecialOffers'
import Gallery from '../components/Gallery'
import OpeningHours from '../components/OpeningHours'

function Home() {
  return (
    <>
      <Hero />
      <FeaturedDishes />
      <SpecialOffers />
      <Gallery />
      <OpeningHours />
    </>
  )
}

export default Home
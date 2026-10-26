import Hero from '../components/Hero'
import FeaturedDishes from '../components/FeaturedDishes'

// Homepage: sections are stacked here, top to bottom.
function Home() {
  return (
    <>
      <Hero />
      <FeaturedDishes />
    </>
  )
}

export default Home
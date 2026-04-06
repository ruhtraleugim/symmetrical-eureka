import Header from './components/Header'
import Hero from './components/Hero'
import Product from './components/Product'
import Benefits from './components/Benefits'
import Proof from './components/Proof'
import Pricing from './components/Pricing'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-gray-950">
      <Header />
      <Hero />
      <Product />
      <Benefits />
      <Proof />
      <Pricing />
      <FinalCTA />
      <Footer />
    </div>
  )
}

export default App

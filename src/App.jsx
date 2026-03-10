import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import HowItWorks from './components/HowItWorks'
import WhoCanApply from './components/WhoCanApply'
import Investors from './components/Investors'
import FeaturedStartups from './components/FeaturedStartups'
import AboutKaroStartup from './components/AboutKaroStartup'
import CallToAction from './components/CallToAction'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-dark-900 text-gray-100 selection:bg-primary-500/30 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <HowItWorks />
        <WhoCanApply />
        <Investors />
        <FeaturedStartups />
        <AboutKaroStartup />
        <CallToAction />
      </main>
      <Footer />
    </div>
  )
}

export default App

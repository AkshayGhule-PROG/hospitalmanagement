import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import Modules from './components/Modules'
import ApiDemo from './components/ApiDemo'
import Stats from './components/Stats'
import TechStack from './components/TechStack'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-surface-900 font-sans overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Modules />
        <ApiDemo />
        <Stats />
        <TechStack />
      </main>
      <Footer />
    </div>
  )
}

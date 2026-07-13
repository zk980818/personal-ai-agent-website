import CustomCursor from './components/CustomCursor'
import Nav from './components/Nav'
import Hero from './components/Hero'
import ProblemSection from './components/ProblemSection'
import TasteSection from './components/TasteSection'
import EchoSection from './components/EchoSection'
import BackgroundSection from './components/BackgroundSection'
import CanvasSection from './components/CanvasSection'
import DifferentSection from './components/DifferentSection'
import TestimonialsSection from './components/TestimonialsSection'
import CurtainSection from './components/CurtainSection'
import Footer from './components/Footer'
import WaterEgg from './components/WaterEgg'
import { useScrollEffects } from './hooks/useScrollEffects'

export default function App() {
  useScrollEffects()

  return (
    <>
      <CustomCursor />
      <Nav />
      <main>
        <Hero />
        <ProblemSection />
        <TasteSection />
        <EchoSection />
        <BackgroundSection />
        <CanvasSection />
        <DifferentSection />
        <TestimonialsSection />
        <CurtainSection />
      </main>
      <Footer />
      <WaterEgg />
    </>
  )
}

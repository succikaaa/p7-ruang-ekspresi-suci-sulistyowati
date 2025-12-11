import Navbar from './components/Navbar'
import Hero from './components/Hero'
import EmpatPilar from './components/EmpatPilar'
import JadwalProgram from './components/JadwalProgram'
import ProgramCard from './components/ProgramCard'
import ShowcaseProjects from './components/ShowcaseProjects'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Tambahkan padding top untuk kompensasi fixed navbar */}
      <div className="pt-20">
        <div id="home">
          <Hero />
        </div>
        
        <div id="about">
          <EmpatPilar />
        </div>
        
        <div id="program">
          <JadwalProgram />
          <ProgramCard />
        </div>
        
        <div id="project">
          <ShowcaseProjects />
        </div>
        
        <div id="testimonials">
          <Testimonials />
        </div>
        
        <div id="contact">
          <Footer />
        </div>
      </div>
    </div>
  )
}

export default App
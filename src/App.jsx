import React from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import About from './components/About'
import Services from './components/Services'
import TilesSpecification from './components/TilesSpecification'
import Explore from './components/Explore'
const App = () => {
  return (
    <div>
     <Navbar />
      <About/>
   <Services/>
    <TilesSpecification/>
   <Explore/>
<Footer />

    </div>
  )
}

export default App
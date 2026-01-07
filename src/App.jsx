import React from 'react'
import { Routes,Route } from 'react-router-dom'
import Header from './components/common/Header'
import Footer from './components/common/Footer'

import Home from './pages/Home'
import AboutUs from './pages/AboutUs'
import Buses from './pages/Buses'
import ContactUs from './pages/ContactUs'

const App = () => {
  return (
    <div>
      <Header/>
      
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
      <Routes>
        <Route path="/about" element={<AboutUs />} />
      </Routes>
      <Routes>
        <Route path="/buses" element={<Buses/>}/>
      </Routes>
      <Routes>
        <Route path="/contact" element={<ContactUs/>}/>
      </Routes>

      <Footer/>

    </div>
  )
}

export default App

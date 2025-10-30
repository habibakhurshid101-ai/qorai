import React from 'react'
import Navbar from './components/Navbar'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/home'
import Footer from './components/Footer'
import Features from './pages/features/index.jsx'
import About from './pages/about/index.jsx'
import Contact from './pages/contact-us/index.jsx'
import Pricing from './pages/pricing/index.jsx'
const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/features' element={<Features />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/pricing' element={<Pricing />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App

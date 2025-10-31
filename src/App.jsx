import React from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop.jsx'

import Home from './pages/home'
import Features from './pages/features/index.jsx'
import About from './pages/about/index.jsx'
import Contact from './pages/contact-us/index.jsx'
import Pricing from './pages/pricing/index.jsx'
import Blog from './pages/blog/index.jsx'
import BlogDetailPage from './pages/blogdetail/index.jsx'
import Career from './pages/career/index.jsx'
import Faq from './pages/faq/index.jsx'
import Review from './pages/review/index.jsx'
import Download from './pages/download/index.jsx'
import NotFound from './pages/not-found/index.jsx'

const App = () => {
  const location = useLocation();

  // Hide Navbar and Footer when path is 404 page
  const hideLayout = location.pathname === '/404' || location.pathname === '/not-found';

  return (
    <div>
      {!hideLayout && <Navbar />}
      <ScrollToTop />

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/features' element={<Features />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/pricing' element={<Pricing />} />
        <Route path='/blog' element={<Blog />} />
        <Route path='/blog/:id' element={<BlogDetailPage />} />
        <Route path='/career' element={<Career />} />
        <Route path='/faqs' element={<Faq />} />
        <Route path='/single-post' element={<Review />} />
        <Route path='/downloads' element={<Download />} />

        {/* 404 page */}
        <Route path='/404' element={<NotFound />} />
        <Route path='*' element={<NotFound />} />
      </Routes>

      {!hideLayout && <Footer />}
    </div>
  );
};

export default App;

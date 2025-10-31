import React from 'react'
import FAQ from '../../components/faq/FAQ'
import Faqs from '../../components/home/Faqs'
import Blog from '../../components/home/Blog'
import FaqHero from '../../components/faq/FaqHero'

const Faq = () => {
  return (
    <div>
      <FaqHero />
      <FAQ />
      <Faqs />
      <Blog />
    </div>
  )
}

export default Faq

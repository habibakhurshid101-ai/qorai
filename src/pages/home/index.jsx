import React from 'react'
import Hero from '../../components/home/Hero'
import Logos from '../../components/home/Logos'
import FutureCommunication from '../../components/home/FutureCommunication'
import SmartFeatures from '../../components/home/SmartFeatures'
import FeatureSection from '../../components/home/FeatureSection'
import StepsSection from '../../components/home/StepsSection'
import Engage from '../../components/home/Engage'
import Testimonials from '../../components/home/Testimonials'
import Faqs from '../../components/home/Faqs'
import Blog from '../../components/home/Blog'
const Home = () => {
  return (
    <div>
      <Hero />
      <Logos />
      <FutureCommunication />
      <SmartFeatures />
      <FeatureSection />
      <StepsSection />
      <Engage />
      <Testimonials />
      <Faqs />
      <Blog />
    </div>
  )
}

export default Home

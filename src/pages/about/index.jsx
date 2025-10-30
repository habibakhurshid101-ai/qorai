import React from 'react'
import AboutHero from '../../components/about/AboutHero'
import FutureCommunication from '../../components/home/FutureCommunication'
import FeatureSection from '../../components/home/FeatureSection'
import Engage from '../../components/home/Engage'
import Faqs from '../../components/home/Faqs'
import Blog from '../../components/home/Blog'

const About = () => {
  return (
    <div>
      <AboutHero />
      <FeatureSection />
      <FutureCommunication />
      <Engage />
      <Faqs />
      <Blog />
    </div>
  )
}

export default About

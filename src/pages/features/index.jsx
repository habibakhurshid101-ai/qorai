import React from 'react'
import FeatureSection from '../../components/home/FeatureSection'
import SmartFeatures from '../../components/home/SmartFeatures'
import FeaturesHero from '../../components/features/FeaturesHero'
import Engage from '../../components/home/Engage'
import StepsSection from '../../components/home/StepsSection'
import Faqs from '../../components/home/Faqs'
import Blog from '../../components/home/Blog'

const Features = () => {
  return (
    <div>
      <FeaturesHero />
      <SmartFeatures />
      <Engage />
      <FeatureSection />
      <StepsSection />
      <Faqs />
      <Blog />
    </div>
  )
}

export default Features

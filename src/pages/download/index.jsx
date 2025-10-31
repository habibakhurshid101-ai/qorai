import React from 'react'
import Engage from '../../components/home/Engage';
import Testimonials from '../../components/home/Testimonials';
import Faqs from '../../components/home/Faqs';
import Blog from '../../components/home/Blog';
import DownloadHero from '../../components/download/DownloadHero';

const Download = () => {
  return (
    <div>
      <DownloadHero />
      <Engage />
      <Testimonials />
      <Faqs />
      <Blog />
    </div>
  )
}

export default Download;

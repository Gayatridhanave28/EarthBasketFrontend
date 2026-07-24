import React from 'react'
import Hero from './Hero'
import Categories from './Categories'
import FeaturedProducts from './FeaturedProducts'
import WhyChooseUs from './WhyChooseUs'

import { Outlet } from 'react-router-dom'

export default function Home() {
  return (
    <div>
      <Hero />

      <Categories />

      
      <WhyChooseUs />

      <Outlet />

    </div>
  )
}

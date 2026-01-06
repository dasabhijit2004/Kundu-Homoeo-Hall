import About from '@/components/About'
import BookAppointment from '@/components/BookAppointment'
import ContactSection from '@/components/ContactSection'
import Hero from '@/components/Hero'
import React from 'react'

const page = () => {
  return (
    <div>
      <Hero />
      <About />
      <BookAppointment />
      <ContactSection />
    </div>
  )
}

export default page
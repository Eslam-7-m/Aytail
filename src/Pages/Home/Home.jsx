import React from 'react';
import Hero from '../../Components/Hero/Hero';
import About from '../About/About';
import Services from '../Services/Services';
import Staff from '../Staff/Staff';
import Recruitment from '../Recruitment/Recruitment';
import WhyChooseUs from '../WhyChooseUs/WhyChooseUs';
import Contact from '../Contact/Contact';

export default function Home() {
  return (
    <div className='py-10'>
      <Hero />
      {/* <About /> */}
      <Staff />
      <Recruitment />
      <Services />
      <WhyChooseUs />
      <Contact />
    </div>
  );
}

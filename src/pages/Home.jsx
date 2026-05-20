import React from 'react';
import Hero from '../components/Home/Hero/Hero';
import AboutUs from '../components/Home/Aboutus';
import OurProjects from '../components/Home/OurProject';
import Testimonials from '../components/Home/Testimonial';
import ContactUs from '../components/Home/Contact';

const Home = () => {
  return (
    // 1. Use <main> for semantic SEO
    // 2. 'flex flex-col' ensures components stack perfectly vertically
    // 3. 'overflow-x-hidden' prevents horizontal scrollbars caused by animations
    <main className="w-full min-h-screen flex flex-col overflow-x-hidden ">
      
      {/* Full Screen Section */}
      <Hero />
      
      {/* Content Section */}
      <AboutUs />

      <OurProjects />
      <Testimonials />
      <ContactUs />



    </main>
  );
};

export default Home;
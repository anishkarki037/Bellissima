import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { OurAcademy } from './components/OurAcademy';
import { WhyUs } from './components/WhyUs';
import { InquireForm } from './components/InquireForm';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="bg-white min-h-screen w-full relative">
      <Navbar />
      <main>
        <Hero />
        <OurAcademy />
        <WhyUs />
        <InquireForm />
      </main>
      <Footer />
    </div>
  );
}

export default App;
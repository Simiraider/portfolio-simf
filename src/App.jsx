import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Roles from './components/Roles';
import About from './components/About';
import Portfolio from './components/Portfolio';
import HireMe from './components/HireMe';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0a0c10] text-gray-100 flex flex-col font-sans">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Roles />
        <About />
        <Portfolio />
        <HireMe />
      </main>
      <Footer />
    </div>
  );
}

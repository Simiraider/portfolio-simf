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
    <div className="site">
      <Navbar />
      <main className="site__main">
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

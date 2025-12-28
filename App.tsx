import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Portfolio from './components/Portfolio';
import Metrics from './components/Metrics';
import Services from './components/Services';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-brand-black min-h-screen text-gray-200 selection:bg-brand-red selection:text-white overflow-x-hidden font-sans">
      <Header />
      <main>
        <Hero />
        <About />
        <Portfolio />
        <Metrics />
        <Services />
      </main>
      <Footer />
    </div>
  );
};

export default App;
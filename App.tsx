
import React from 'react';
import { motion } from 'framer-motion';
import Header from './components/Header';
import Hero from './components/Hero';
import TrustSignals from './components/TrustSignals';
import Services from './components/Services';
import WhyUs from './components/WhyUs';
import TechGrid from './components/TechGrid';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import Location from './components/Location';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

const App: React.FC = () => {
  return (
    <div className="bg-mesh min-h-screen">
      <Header />
      <main>
        <Hero />
        
        <TrustSignals />

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <Services />
        </motion.div>

        <WhyUs />

        <TechGrid />
        
        <Process />

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <Testimonials />
        </motion.div>

        <Location />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default App;

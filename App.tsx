import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Vision from './components/Vision';
import Roles from './components/Roles';
import Workflow from './components/Workflow';
import DashboardPreview from './components/DashboardPreview';
import CTA from './components/CTA';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-slate-900 text-slate-200">
      <Header />
      <main className="animate-fadeIn">
        <Hero />
        <Vision />
        <Roles />
        <Workflow />
        <DashboardPreview />
        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default App;
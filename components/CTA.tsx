import React from 'react';
import { WhatsappIcon } from './icons/WhatsappIcon';

const CTA: React.FC = () => {
  const whatsappUrl = "https://wa.me/919159007007?text=DockFlow%20Demo%20Required";
  return (
    <section id="cta" className="bg-slate-800/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Ready to Fix Your Dock Chaos?
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-400">
          Stop juggling spreadsheets and start making data-driven decisions. See how DockFlow can bring efficiency and clarity to your warehouse today.
        </p>
        <div className="mt-8">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-10 py-4 text-xl font-semibold text-white bg-green-500 rounded-lg shadow-lg hover:bg-green-600 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-green-500"
          >
            <WhatsappIcon className="h-7 w-7" />
            Get a Live Demo
          </a>
        </div>
      </div>
    </section>
  );
};

export default CTA;
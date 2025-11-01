import React from 'react';
import { WhatsappIcon } from './icons/WhatsappIcon';

const Hero: React.FC = () => {
  const whatsappUrl = "https://wa.me/919159007007?text=DockFlow%20Demo%20Required";
  return (
    <section className="relative py-20 sm:py-28 lg:py-32 bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 bg-grid-slate-700/[0.05] [mask-image:linear-gradient(0deg,rgba(255,255,255,0.0),rgba(255,255,255,1.0))]"></div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
          Stop Guessing. Start Managing.
        </h1>
        <p className="mt-6 max-w-3xl mx-auto text-lg sm:text-xl text-slate-400">
          Tired of truck queues, costly delays, and operational guesswork? DockFlow brings crystal-clear visibility to your entire dock operation, in real-time.
        </p>
        <div className="mt-8 flex justify-center">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-3 text-lg font-semibold text-white bg-green-500 rounded-md hover:bg-green-600 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-green-500 shadow-lg"
          >
            <WhatsappIcon className="h-6 w-6" />
            Request a Demo on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
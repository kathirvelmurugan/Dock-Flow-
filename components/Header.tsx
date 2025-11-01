import React from 'react';
import { TruckIcon } from './icons/TruckIcon';
import { WhatsappIcon } from './icons/WhatsappIcon';

const Header: React.FC = () => {
  const whatsappUrl = "https://wa.me/919159007007?text=DockFlow%20Demo%20Required";
  return (
    <header className="sticky top-0 z-50 bg-slate-900/70 backdrop-blur-lg border-b border-slate-700">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <TruckIcon className="h-8 w-8 text-cyan-400" />
            <span className="ml-3 text-2xl font-bold text-white">DockFlow</span>
          </div>
          <div className="flex items-center">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-green-500 rounded-md hover:bg-green-600 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-green-500"
            >
              <WhatsappIcon className="h-5 w-5" />
              Request a Demo
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
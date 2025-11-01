import React from 'react';
import { TruckIcon } from './icons/TruckIcon';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 border-t border-slate-700">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center mb-4 md:mb-0">
            <TruckIcon className="h-7 w-7 text-cyan-400" />
            <span className="ml-3 text-xl font-bold text-white">DockFlow</span>
          </div>
          <p className="text-sm text-slate-400 text-center md:text-left">
            &copy; {new Date().getFullYear()} DockFlow Inc. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-sm text-slate-400 hover:text-cyan-400 transition-colors">Privacy</a>
            <a href="#" className="text-sm text-slate-400 hover:text-cyan-400 transition-colors">Terms</a>
            <a href="#" className="text-sm text-slate-400 hover:text-cyan-400 transition-colors">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

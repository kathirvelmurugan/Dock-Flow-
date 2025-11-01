import React from 'react';
import { ChartBarIcon } from './icons/ChartBarIcon';
import { ShieldCheckIcon } from './icons/ShieldCheckIcon';
import { UserGroupIcon } from './icons/UserGroupIcon';

const roles = [
  {
    icon: <ChartBarIcon className="h-10 w-10 text-cyan-400" />,
    title: 'The Admin (The Strategist)',
    description: 'The warehouse manager or supervisor who needs a high-level overview of the entire operation.',
    power: 'Gains access to a powerful Admin Dashboard with real-time KPIs. Configure the system, manage suppliers, and use one-click reporting for deep-dive analysis. They also control Dock Maintenance Mode.',
  },
  {
    icon: <ShieldCheckIcon className="h-10 w-10 text-cyan-400" />,
    title: 'The Gate Security (The Conductor)',
    description: 'The first point of contact, responsible for managing the flow of incoming vehicles and assigning them to docks.',
    power: 'Works from a streamlined Security Dashboard. A simple form makes vehicle registration effortless. They get a live, graphical Warehouse Layout and a prioritized Staging Area list with smart visual cues.',
  },
  {
    icon: <UserGroupIcon className="h-10 w-10 text-cyan-400" />,
    title: 'The Dock Operator (The Ground Crew)',
    description: 'The hands-on staff at a specific dock responsible for overseeing the unloading process.',
    power: 'Sees a hyper-focused Operator Dashboard that only shows vehicles assigned to their specific dock. This eliminates confusion and allows them to manage resource assignment and update vehicle status with simple clicks.',
  },
];

const Roles: React.FC = () => {
  return (
    <section id="roles" className="py-20 sm:py-24 bg-slate-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Empowering Your Entire Team</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-400">
            DockFlow provides a unique, tailored interface for each critical role in the logistics chain.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {roles.map((role, index) => (
            <div key={index} className="bg-slate-800 rounded-lg p-8 flex flex-col shadow-lg hover:shadow-cyan-500/20 hover:scale-[1.02] transition-all duration-300">
              <div className="flex items-center">
                {role.icon}
                <h3 className="ml-4 text-xl font-bold text-white">{role.title}</h3>
              </div>
              <p className="mt-4 text-slate-400 flex-grow">{role.description}</p>
              <div className="mt-6 pt-6 border-t border-slate-700">
                <h4 className="text-sm font-semibold text-cyan-400 uppercase tracking-wider">DockFlow Power</h4>
                <p className="mt-2 text-slate-300">{role.power}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Roles;

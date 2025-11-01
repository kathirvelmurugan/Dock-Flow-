import React from 'react';

const Vision: React.FC = () => {
  return (
    <section className="py-20 sm:py-24 bg-slate-800/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            From Chaos to Clarity
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-400">
            Every busy warehouse faces the same challenges: long queues, inefficient dock usage, and operational decisions based on guesswork.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="p-8 bg-slate-800 rounded-lg shadow-lg">
            <h3 className="text-2xl font-semibold text-red-400">The Old Way</h3>
            <p className="mt-4 text-slate-400">
              Traditional methods using paper logs, spreadsheets, and walkie-talkies are slow, prone to error, and create information silos that lead to costly delays and frustration.
            </p>
            <ul className="mt-6 space-y-3 text-slate-400 list-disc list-inside">
              <li>Long queues of trucks</li>
              <li>Inefficient dock usage</li>
              <li>Zero visibility on delays</li>
              <li>Guesswork-based decisions</li>
            </ul>
          </div>
          <div className="p-8 bg-slate-800 rounded-lg shadow-lg border-2 border-cyan-500">
            <h3 className="text-2xl font-semibold text-cyan-400">The DockFlow Way</h3>
            <p className="mt-4 text-slate-300">
              DockFlow replaces chaos with a single source of truth. Our digital platform connects every stakeholder to streamline the vehicle lifecycle, maximize efficiency, and capture data for continuous improvement.
            </p>
             <ul className="mt-6 space-y-3 text-slate-300 list-disc list-inside">
              <li>Streamlined vehicle flow</li>
              <li>Maximized dock utilization</li>
              <li>Real-time operational visibility</li>
              <li>Data-driven insights</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Vision;

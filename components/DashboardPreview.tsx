import React from 'react';
import { ChartBarIcon } from './icons/ChartBarIcon';
import { ClockIcon } from './icons/ClockIcon';
import { TruckIcon } from './icons/TruckIcon';

const KpiCard: React.FC<{ title: string; value: string; icon: React.ReactNode; change: string; changeType: 'increase' | 'decrease' }> = ({ title, value, icon, change, changeType }) => {
    const isIncrease = changeType === 'increase';
    return (
        <div className="bg-slate-700/50 p-4 rounded-lg">
            <div className="flex items-center">
                <div className="p-2 bg-slate-600 rounded-md mr-4">
                    {icon}
                </div>
                <div>
                    <p className="text-sm text-slate-400">{title}</p>
                    <p className="text-2xl font-bold text-white">{value}</p>
                </div>
            </div>
            <p className={`mt-2 text-sm flex items-center ${isIncrease ? 'text-red-400' : 'text-green-400'}`}>
                {change} {isIncrease ? 'increase' : 'decrease'} vs last week
            </p>
        </div>
    );
};

const DashboardPreview: React.FC = () => {
  return (
    <section className="py-20 sm:py-24 bg-slate-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Your Command Center</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-400">
            Gain a high-level overview of your entire operation with a powerful dashboard and one-click reporting.
          </p>
        </div>
        
        <div className="mt-12 max-w-6xl mx-auto bg-slate-800 rounded-xl shadow-2xl overflow-hidden border border-slate-700">
            <div className="p-2 bg-slate-700 flex items-center">
                <div className="flex space-x-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <div className="flex-grow text-center text-sm text-slate-400">Admin Dashboard - DockFlow</div>
            </div>
            <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <KpiCard title="Average Wait Time" value="47 mins" icon={<ClockIcon className="h-6 w-6 text-cyan-300"/>} change="12%" changeType="decrease"/>
                    <KpiCard title="Average Unloading Time" value="1h 23m" icon={<TruckIcon className="h-6 w-6 text-cyan-300"/>} change="5%" changeType="decrease"/>
                    <KpiCard title="Dock Utilization" value="89%" icon={<ChartBarIcon className="h-6 w-6 text-cyan-300"/>} change="8%" changeType="increase"/>
                </div>

                <div className="mt-8 bg-slate-700/50 p-6 rounded-lg">
                    <h3 className="text-lg font-semibold text-white">Daily Vehicle Throughput</h3>
                    <div className="mt-4 h-64 flex items-end space-x-2 sm:space-x-4">
                        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => (
                            <div key={day} className="flex-1 flex flex-col items-center">
                                <div className="w-full bg-cyan-500 rounded-t-md hover:bg-cyan-400 transition-colors" style={{height: `${[60, 75, 80, 70, 90, 85, 50][i]}%`}}></div>
                                <p className="text-xs sm:text-sm mt-2 text-slate-400">{day}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-6 text-right">
                    <button className="px-5 py-2 text-sm font-semibold text-white bg-slate-600 rounded-md hover:bg-slate-500 transition-colors">
                        Export as CSV
                    </button>
                </div>
            </div>
        </div>

      </div>
    </section>
  );
};

export default DashboardPreview;

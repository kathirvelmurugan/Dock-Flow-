import React from 'react';
import { ClipboardListIcon } from './icons/ClipboardListIcon';
import { ClockIcon } from './icons/ClockIcon';
import { MapIcon } from './icons/MapIcon';
import { ArrowSmRightIcon } from './icons/ArrowSmRightIcon';
import { CheckCircleIcon } from './icons/CheckCircleIcon';
import { ExclamationIcon } from './icons/ExclamationIcon';

const workflowSteps = [
  {
    step: 1,
    title: 'Instant Registration & Entry',
    actor: 'Gate Security',
    action: 'A truck arrives. The guard uses the clean "Vehicle Arrival Registration" form to enter its registration number and select the supplier.',
    response: 'The vehicle is instantly logged with a "Staging" status. It appears in the "Staging Area" list, and a live timer tracking its wait time begins.',
    icon: <ClipboardListIcon className="h-8 w-8 text-white" />,
    animationIdea: 'An animated truck icon drives onto the screen. As it stops, the simple registration form elegantly slides into view next to it.',
    visual: (
        <div className="bg-slate-700 p-4 rounded-md mt-4 w-full max-w-sm mx-auto">
            <h4 className="font-semibold text-white text-center">Vehicle Registration</h4>
            <div className="mt-2 space-y-2">
                <input type="text" placeholder="Registration Number" className="w-full bg-slate-800 border border-slate-600 rounded-md p-1 text-sm text-white" disabled/>
                <input type="text" placeholder="Supplier" className="w-full bg-slate-800 border border-slate-600 rounded-md p-1 text-sm text-white" disabled/>
            </div>
        </div>
    ),
  },
  {
    step: 2,
    title: 'Smart Prioritization in Staging',
    actor: 'Gate Security',
    action: 'The vehicle waits. The guard monitors the "Staging Area" list on their dashboard.',
    response: 'DockFlow automatically helps prioritize. The border of a vehicle\'s card changes color based on its wait time: yellow after 2 hours and red after 4 hours.',
    icon: <ClockIcon className="h-8 w-8 text-white" />,
    animationIdea: 'Show a vehicle card with a ticking clock icon. As the timer hits "2h", the card\'s border smoothly pulses and transitions to a cautionary yellow.',
    visual: (
        <div className="border-2 border-yellow-400 bg-slate-700 p-3 rounded-md mt-4 flex justify-between items-center w-full max-w-sm mx-auto animate-pulse">
            <span className="font-mono text-white">TRUCK-123</span>
            <span className="text-yellow-300 font-semibold">Waiting: 2h 05m</span>
        </div>
    )
  },
  {
    step: 3,
    title: 'Intelligent Dock Assignment',
    actor: 'Gate Security',
    action: 'A dock becomes free. The guard consults the Warehouse Layout, identifies an available (green) dock, and assigns the highest-priority vehicle.',
    response: 'The vehicle’s status updates to "Called In". On the layout, the assigned dock\'s color instantly flips from green to yellow (Assigned).',
    icon: <MapIcon className="h-8 w-8 text-white" />,
    animationIdea: 'On a graphical map of the warehouse, a bright line animates from the "Staging Area" to the assigned dock, which then pulses yellow.',
    visual: (
        <div className="flex items-center justify-center gap-4 mt-4 w-full max-w-sm mx-auto">
            <div className="text-center">
                <div className="bg-slate-600 p-2 rounded-md font-mono text-white text-sm">Staging</div>
                <div className="font-mono text-yellow-300 text-sm">TRUCK-123</div>
            </div>
            <ArrowSmRightIcon className="h-8 w-8 text-cyan-400 shrink-0"/>
             <div className="text-center">
                <div className="bg-yellow-500 text-black font-bold p-3 rounded-md text-sm">Dock 3</div>
                <div className="text-sm text-slate-300">Assigned</div>
            </div>
        </div>
    )
  },
  {
    step: 4,
    title: 'Real-Time Unloading & Monitoring',
    actor: 'Dock Operator',
    action: 'The vehicle arrives. The operator opens their dashboard, clicks "Assign Resources," and logs the driver\'s details.',
    response: 'The status automatically updates to "Unloading". The dock on the Warehouse Layout turns blue, and a live timer starts. A warning icon appears if it exceeds 2 hours.',
    icon: <ArrowSmRightIcon className="h-8 w-8 text-white" />,
    animationIdea: 'A progress bar begins filling on the vehicle card. If the timer passes a threshold, it starts to pulse red.',
    visual: (
        <div className="border-2 border-blue-500 bg-slate-700 p-3 rounded-md mt-4 w-full max-w-sm mx-auto">
             <div className="flex justify-between items-center">
                <span className="font-mono text-white">TRUCK-123 @ Dock 3</span>
                <div className="flex items-center gap-2">
                    <ExclamationIcon className="h-5 w-5 text-red-400 animate-pulse" title="Exceeded 2 hours" />
                    <span className="text-blue-300 font-semibold flex items-center"><ClockIcon className="h-4 w-4 mr-1"/> 2h 15m</span>
                </div>
            </div>
            <div className="w-full bg-slate-600 rounded-full h-2.5 mt-2">
                <div className="bg-blue-500 h-2.5 rounded-full" style={{width: '95%'}}></div>
            </div>
        </div>
    )
  },
  {
    step: 5,
    title: 'Effortless Completion & Data Capture',
    actor: 'Dock Operator',
    action: 'The unloading is finished. The operator clicks the "Complete Unloading" button.',
    response: 'The vehicle status is set to "Completed". All timestamps are finalized and saved. The dock on the layout instantly reverts to green (Available).',
    icon: <CheckCircleIcon className="h-8 w-8 text-white" />,
    animationIdea: 'A satisfying checkmark animates over the vehicle card before it smoothly archives itself. The dock on the layout flashes green.',
     visual: (
        <div className="border-2 border-green-500 bg-slate-700 p-3 rounded-md mt-4 flex justify-between items-center w-full max-w-sm mx-auto">
            <span className="font-mono text-white line-through">TRUCK-123 @ Dock 3</span>
            <div className="flex items-center text-green-400 font-semibold">
                <CheckCircleIcon className="h-5 w-5 mr-2" />
                Completed
            </div>
        </div>
    )
  },
];

const Workflow: React.FC = () => {
  return (
    <section id="workflow" className="py-20 sm:py-24 bg-slate-800/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">A Seamless Workflow in 5 Steps</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-400">
            Follow the journey of every vehicle managed by DockFlow, from arrival to departure.
          </p>
        </div>

        <div className="mt-16 max-w-4xl mx-auto">
          <div className="relative">
             <div className="absolute left-9 top-0 h-full w-0.5 bg-slate-700" aria-hidden="true"></div>
            {workflowSteps.map((item, index) => (
              <div key={item.step} className="relative pl-20 pb-12">
                <div className="absolute left-0 top-0 flex items-center justify-center w-18 h-18">
                   <div className="flex items-center justify-center w-18 h-18 rounded-full bg-slate-700 ring-4 ring-slate-800/50 group hover:ring-cyan-500/50 transition-shadow duration-300">
                     <div className="flex items-center justify-center w-14 h-14 rounded-full bg-cyan-500 text-xl font-bold text-white group-hover:scale-110 transition-transform duration-300">
                        {item.step}
                    </div>
                  </div>
                </div>
                
                <div className="bg-slate-800 rounded-lg p-6 shadow-lg">
                    <h3 className="text-2xl font-bold text-white">{item.title}</h3>
                    <p className="mt-2 text-slate-400"><span className="font-semibold text-slate-300">Actor:</span> {item.actor}</p>
                    <div className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-6 text-sm">
                        <div>
                            <p className="font-semibold text-cyan-400">Action</p>
                            <p className="text-slate-300">{item.action}</p>
                        </div>
                        <div>
                            <p className="font-semibold text-cyan-400">System Response</p>
                            <p className="text-slate-300">{item.response}</p>
                        </div>
                    </div>
                    <div className="mt-6 border-t border-slate-700 pt-4">
                        {item.visual}
                    </div>
                     <p className="mt-4 text-xs text-center text-slate-500 italic">Micro-Animation Idea: {item.animationIdea}</p>
                </div>

              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Workflow;
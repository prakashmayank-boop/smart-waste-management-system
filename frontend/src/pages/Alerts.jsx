import React from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import AlertCard from '../components/AlertCard';

const Alerts = () => {
  const activeAlerts = [
    { id: 4, title: "System Initialized", description: "Waiting for hardware sensor data streams.", type: "info", time: "Just now" },
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-background text-gray-100 font-sans">
      <Sidebar />
      <div className="flex-1 overflow-y-auto px-4 lg:px-8 pb-8 custom-scrollbar">
        <Navbar />
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-black tracking-tight text-gray-100 uppercase italic">System Alerts</h2>
            <button className="text-[10px] px-6 py-2 bg-gray-800/50 hover:bg-primary/20 border border-white/5 hover:border-primary/40 text-gray-400 hover:text-white rounded-xl transition-all duration-300 font-bold uppercase tracking-widest">
              Mark all as read
            </button>
          </div>
          
          <div className="glass-card p-6 rounded-3xl border border-white/5">
             <div className="space-y-4">
               {activeAlerts.map(alert => (
                 <AlertCard key={alert.id} alert={alert} />
               ))}
               <div className="pt-6 border-t border-white/5 text-center">
                  <p className="text-[10px] text-gray-600 font-bold uppercase tracking-widest">End of Stream</p>
               </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Alerts;

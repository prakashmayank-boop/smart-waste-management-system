import React, { useState } from 'react';
import { AreaChart, Area, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const GraphCard = ({ bins, historyData }) => {
  const [activeTab, setActiveTab] = useState('area');

  // Use provided historyData
  const chartData = historyData || [];

  // Compute Risk Data for Pie Chart based on real bins
  const riskCounts = { Safe: 0, Medium: 0, Critical: 0 };
  if (bins && bins.length > 0) {
    bins.forEach(b => {
      const level = b.level || b.fillLevel || 0;
      if (level >= 80) riskCounts.Critical++;
      else if (level >= 50) riskCounts.Medium++;
      else riskCounts.Safe++;
    });
  } else {
    riskCounts.Safe = 1; 
  }

  const pieData = [
    { name: 'Safe', value: riskCounts.Safe, color: '#10B981' },
    { name: 'Medium', value: riskCounts.Medium, color: '#F59E0B' },
    { name: 'Critical', value: riskCounts.Critical, color: '#EF4444' }
  ].filter(d => d.value > 0);

  return (
    <div className="glass-card p-6 rounded-3xl border border-white/5 h-full min-h-[350px] flex flex-col relative overflow-hidden group">
      {/* Background Glow */}
      <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-blue-500/5 rounded-full blur-[100px] pointer-events-none group-hover:bg-blue-500/10 transition-colors duration-500"></div>
      
      <div className="flex justify-between items-center mb-6 relative z-10">
        <div>
          <h3 className="text-xl font-black text-white">Waste Analytics</h3>
          <p className="text-[10px] text-gray-500 mt-1 uppercase tracking-widest font-bold opacity-60">Real-time city-wide monitoring</p>
        </div>
        <div className="flex space-x-1 bg-black/40 p-1.5 rounded-2xl border border-white/5 shadow-inner">
          {[
            { id: 'area', label: 'Volume' },
            { id: 'line', label: 'Growth' },
            { id: 'pie', label: 'Risk' }
          ].map(tab => (
            <button 
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-1.5 text-[10px] font-black uppercase tracking-tighter rounded-xl transition-all duration-300 ${activeTab === tab.id ? 'bg-primary text-white shadow-[0_0_15px_rgba(34,197,94,0.4)]' : 'text-gray-500 hover:text-gray-300 hover:bg-white/5'}`}
            >{tab.label}</button>
          ))}
        </div>
      </div>


      <div className="flex-1 w-full h-full min-h-[250px] relative z-10">
        <ResponsiveContainer width="100%" height="100%">
          {activeTab === 'area' ? (
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorWaste" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22C55E" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#22C55E" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="name" stroke="#374151" tick={{ fill: '#6B7280', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis stroke="#374151" tick={{ fill: '#6B7280', fontSize: 10 }} axisLine={false} tickLine={false} />
              <CartesianGrid strokeDasharray="3 3" stroke="#1F2937" vertical={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: 'rgba(17, 24, 39, 0.8)', backdropFilter: 'blur(8px)', borderRadius: '12px', border: '1px solid #374151', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)' }} 
                itemStyle={{ color: '#22C55E' }}
                cursor={{ stroke: '#374151', strokeWidth: 1 }}
              />
              <Area type="monotone" dataKey="waste" stroke="#22C55E" strokeWidth={3} fillOpacity={1} fill="url(#colorWaste)" animationDuration={1500} />
            </AreaChart>
          ) : activeTab === 'line' ? (
            <LineChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <XAxis dataKey="name" stroke="#374151" tick={{ fill: '#6B7280', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis stroke="#374151" tick={{ fill: '#6B7280', fontSize: 10 }} axisLine={false} tickLine={false} />
              <CartesianGrid strokeDasharray="3 3" stroke="#1F2937" vertical={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: 'rgba(17, 24, 39, 0.8)', backdropFilter: 'blur(8px)', borderRadius: '12px', border: '1px solid #374151' }}
                cursor={{ stroke: '#374151', strokeWidth: 1 }}
              />
              <Line type="monotone" dataKey="waste" stroke="#8B5CF6" strokeWidth={4} dot={{ fill: '#8B5CF6', r: 4, strokeWidth: 2, stroke: '#111827' }} activeDot={{ r: 7, strokeWidth: 0 }} animationDuration={1500} />
            </LineChart>
          ) : (
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={65}
                outerRadius={95}
                paddingAngle={8}
                dataKey="value"
                stroke="none"
                animationBegin={0}
                animationDuration={1500}
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} style={{ filter: `drop-shadow(0 0 8px ${entry.color}44)` }} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: 'rgba(17, 24, 39, 0.8)', backdropFilter: 'blur(8px)', borderRadius: '12px', border: '1px solid #374151' }} />
              <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ color: '#9CA3AF', fontSize: '12px', paddingTop: '20px' }} />
            </PieChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default GraphCard;

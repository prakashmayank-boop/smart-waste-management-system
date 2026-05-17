import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';

const ComparisonChart = () => {
  // Mock data for area-wise (bin-wise) comparison
  const data = [
    { name: 'Monday', bin1: 45, bin2: 38 },
    { name: 'Tuesday', bin2: 52, bin1: 48 },
    { name: 'Wednesday', bin1: 75, bin2: 61 },
    { name: 'Thursday', bin1: 55, bin2: 82 },
    { name: 'Friday', bin1: 90, bin2: 45 },
    { name: 'Saturday', bin1: 65, bin2: 70 },
    { name: 'Sunday', bin1: 40, bin2: 55 },
  ];

  return (
    <div className="w-full h-full flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-lg font-black text-white uppercase tracking-tight">Performance Comparison</h3>
          <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest opacity-60">Bin-01 vs Bin-02 Weekly Load</p>
        </div>
        <div className="flex gap-2">
            <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_#22C55E]"></div>
                <span className="text-[10px] text-gray-400 font-bold">BIN_01</span>
            </div>
            <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_8px_#3B82F6]"></div>
                <span className="text-[10px] text-gray-400 font-bold">BIN_02</span>
            </div>
        </div>
      </div>

      <div className="flex-1 w-full min-h-[250px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 20, right: 30, left: -20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1F2937" vertical={false} />
            <XAxis 
                dataKey="name" 
                stroke="#4B5563" 
                tick={{ fill: '#9CA3AF', fontSize: 10, fontWeight: 800 }} 
                axisLine={false}
                tickLine={false}
            />
            <YAxis 
                stroke="#4B5563" 
                tick={{ fill: '#9CA3AF', fontSize: 10, fontWeight: 800 }} 
                axisLine={false}
                tickLine={false}
            />
            <Tooltip 
                cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                contentStyle={{ 
                    backgroundColor: 'rgba(17, 24, 39, 0.9)', 
                    backdropFilter: 'blur(8px)', 
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '16px',
                    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.5)'
                }}
                itemStyle={{ fontSize: '12px', fontWeight: 'bold' }}
            />
            <Bar 
                dataKey="bin1" 
                fill="#22C55E" 
                radius={[4, 4, 0, 0]} 
                barSize={12} 
                animationDuration={1500}
            />
            <Bar 
                dataKey="bin2" 
                fill="#3B82F6" 
                radius={[4, 4, 0, 0]} 
                barSize={12} 
                animationDuration={1500}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ComparisonChart;

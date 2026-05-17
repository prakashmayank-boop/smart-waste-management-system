import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { motion } from 'framer-motion';

const ClassificationChart = ({ binId, organic, inorganic }) => {
  const data = [
    { name: 'Organic', value: organic },
    { name: 'Inorganic', value: inorganic },
  ];

  const COLORS = ['#22c55e', '#3b82f6']; // Green for Organic, Blue for Inorganic

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass-card p-6 rounded-3xl border border-white/5 h-full flex flex-col"
    >
      <h3 className="text-xl font-black text-white tracking-tight mb-4 uppercase">{binId} Composition</h3>
      
      <div className="flex-1 min-h-[250px] relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
              animationBegin={0}
              animationDuration={1500}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ backgroundColor: '#0B1220', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
              itemStyle={{ color: '#fff' }}
            />
            <Legend verticalAlign="bottom" height={36}/>
          </PieChart>
        </ResponsiveContainer>
        
        {/* Center Label */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none mb-8">
          <span className="text-2xl font-black text-white">{organic}%</span>
          <span className="text-[10px] text-gray-500 uppercase font-bold tracking-tighter">Organic</span>
        </div>
      </div>
    </motion.div>
  );
};

export default ClassificationChart;

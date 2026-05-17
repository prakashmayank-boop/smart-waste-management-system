import React from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import GraphCard from '../components/GraphCard';
import ComparisonChart from '../components/ComparisonChart';
import { fetchAllBins } from '../services/api';
import { useState, useEffect } from 'react';

const Analytics = () => {
  const [bins, setBins] = useState([]);
  const [historyData, setHistoryData] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      const binsData = await fetchAllBins();
      if (binsData) {
        setBins(binsData);
        // Sort data chronologically (oldest to newest) for a proper trend graph
        const sortedData = [...binsData].sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
        
        // Map history data for the graph
        const history = sortedData.map(record => ({
          name: new Date(record.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          waste: record.fillLevel
        }));
        setHistoryData(history.slice(-12));
      }
    };
    loadData();
    const interval = setInterval(loadData, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar />
      <div className="flex-1 overflow-y-auto px-4 lg:px-8 pb-8">
        <Navbar />
        <div className="max-w-7xl mx-auto space-y-6">
          <h2 className="text-2xl font-bold text-gray-100 mb-6">Advanced Analytics</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="h-[400px]">
                <GraphCard bins={bins} historyData={historyData} />
              </div>
             <div className="glass p-6 rounded-3xl border border-white/5 flex items-center justify-center h-[400px]">
                <ComparisonChart />
             </div>
          </div>
          
          <div className="glass p-6 rounded-xl border border-gray-800">
             <h3 className="text-lg font-semibold text-gray-100 mb-4">Weekly Summary Report</h3>
             <p className="text-gray-400">Detailed tabular data and further metrics will be displayed here.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;

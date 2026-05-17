import React, { useState, useEffect } from 'react';
import { BiErrorCircle, BiX, BiCheckCircle } from 'react-icons/bi';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import StatsCard from '../components/StatsCard';
import BinCard from '../components/BinCard';
import AlertCard from '../components/AlertCard';
import GraphCard from '../components/GraphCard';
import PredictionPanel from '../components/PredictionPanel';
import RouteOptimization from '../components/RouteOptimization';
import AIInsights from '../components/AIInsights';
import RiskCard from '../components/RiskCard';
import ClassificationCard from '../components/ClassificationCard';
import ClassificationChart from '../components/ClassificationChart';
import LiquidDetectionCard from '../components/LiquidDetectionCard';
import { motion, AnimatePresence } from 'framer-motion';
import { fetchDashboardStats, fetchAllBins } from '../services/api';

const Dashboard = () => {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState([]);
  const [bins, setBins] = useState([]);
  const [criticalAlert, setCriticalAlert] = useState(null);
  const [insights, setInsights] = useState(null);
  const [predictionsData, setPredictionsData] = useState([]);
  const [historyData, setHistoryData] = useState([]);
  const [classifications, setClassifications] = useState({});
  const [liquidStates, setLiquidStates] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      // setLoading(true); // Don't show full loading on every 3s refresh
      
      const [statsData, binsData] = await Promise.all([
        fetchDashboardStats(),
        fetchAllBins()
      ]);

      if (statsData) {
        setStats([
          { title: "Total Bins", value: statsData.totalBins, icon: "BiTrash", color: "text-blue-500" },
          { title: "Overflow Bins", value: statsData.criticalBins, icon: "BiErrorCircle", color: "text-red-500" },
          { title: "Average Fill", value: `${statsData.averageFillLevel}%`, icon: "BiTrendingUp", color: "text-green-500" },
          { title: "Critical Alerts", value: statsData.activeAlerts, icon: "BiBell", color: "text-yellow-500" },
        ]);
      }

      if (binsData) {
        // Group by binId to find the latest record for each bin
        const binGroups = {};
        const history = [];

        // Sort by timestamp to ensure we process in order
        const sortedData = [...binsData].sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));

        sortedData.forEach(record => {
          const id = record.binId || 'Unknown';
          binGroups[id] = record;
          
          // Collect data for charts (latest 15 entries for a clean view)
          history.push({
            name: new Date(record.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            waste: record.fillLevel
          });
        });

        // Limit to 2 bins for the project
        const mappedBins = Object.values(binGroups).map(b => ({
          id: b._id,
          binId: b.binId,
          name: `Bin - ${b.binId || 'Unknown'}`,
          level: b.fillLevel || 0,
          status: b.status === 'needs_maintenance' ? 'Critical' : (b.fillLevel >= 80 ? 'Critical' : (b.fillLevel >= 50 ? 'Medium' : 'Safe')),
          location: b.location ? `Lat: ${b.location.lat}, Lng: ${b.location.lng}` : 'Unknown Location',
          lastUpdated: b.timestamp ? (() => {
            const date = new Date(b.timestamp);
            const now = new Date();
            const diffMs = now - date;
            const diffMins = Math.floor(diffMs / (1000 * 60));
            
            if (diffMins < 1) return 'Just now';
            if (diffMins < 60) return `${diffMins}m ago`;
            if (diffMins < 1440) { // Less than 24 hours
                const isToday = date.getDate() === now.getDate() &&
                                date.getMonth() === now.getMonth() &&
                                date.getFullYear() === now.getFullYear();
                return isToday ? date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : `Yesterday, ${date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
            }
            return date.toLocaleDateString([], { month: 'short', day: 'numeric' }) + ', ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
          })() : 'Just now'
        })).slice(0, 1);

        setBins(mappedBins);
        setHistoryData(history.slice(-12)); // Keep last 12 points for charts

        // Check for critical bins to show popup
        const critical = Object.values(binGroups).find(b => b.fillLevel >= 80);
        if (critical) {
          setCriticalAlert(critical);
        } else {
          setCriticalAlert(null);
        }

        // Extract Waste Classification Data for each binId
        const binClassificationMap = {};
        [...sortedData].reverse().forEach(r => {
          if (r.organicPercentage !== undefined && !binClassificationMap[r.binId]) {
            binClassificationMap[r.binId] = {
              binId: r.binId,
              organic: r.organicPercentage,
              inorganic: r.inorganicPercentage,
              lastUpdated: new Date(r.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
            };
          }
        });
        setClassifications(binClassificationMap);

        // Extract Liquid Detection Data
        const liquidDetectionMap = {};
        [...sortedData].reverse().forEach(r => {
          if (r.liquidDetected !== undefined && !liquidDetectionMap[r.binId]) {
            liquidDetectionMap[r.binId] = {
              binId: r.binId,
              detected: r.liquidDetected
            };
          }
        });
        
        // Ensure we always show at least 1 bin for the dashboard layout
        const finalLiquidData = Object.values(liquidDetectionMap);
        if (finalLiquidData.length === 0) {
          setLiquidStates([
            { binId: 'BIN_01', detected: false }
          ]);
        } else {
          setLiquidStates(finalLiquidData.slice(0, 1));
        }
      }

      setLoading(false);
    };

    loadData();
    // Live refresh every 3 seconds for hackathon-ready real-time feel
    const interval = setInterval(loadData, 3000);
    return () => clearInterval(interval);
  }, []);

  const anyCritical = predictionsData.some(p => p.riskLevel === 'Critical');

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      
      {/* Critical Alert Popup */}
      {criticalAlert && (
        <div className="fixed top-6 right-6 z-[100] bg-red-600/90 backdrop-blur-md border-2 border-red-400 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-4 animate-pulse">
          <BiErrorCircle className="text-4xl text-red-200" />
          <div>
            <h4 className="font-bold text-lg">CRITICAL ALERT!</h4>
            <p className="text-sm font-medium">Bin {criticalAlert.binId || criticalAlert._id} has reached {criticalAlert.fillLevel}%</p>
          </div>
          <button 
            onClick={() => setCriticalAlert(null)} 
            className="ml-4 hover:bg-red-500 rounded-full p-1 transition-colors"
          >
            <BiX className="text-2xl" />
          </button>
        </div>
      )}

      <Sidebar />
      
      <div className="flex-1 overflow-y-auto px-4 lg:px-8 pb-8 custom-scrollbar">
        <Navbar />

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-7xl mx-auto space-y-6"
        >
          {/* Top Stats Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {loading ? (
              <div className="col-span-full text-center text-gray-400 py-4">Loading stats...</div>
            ) : (
              stats.map((stat, index) => (
                <StatsCard key={index} stat={stat} index={index} />
              ))
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column (Main Content) */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* Bin Status Grid */}
              <div>
                <div className="flex justify-between items-end mb-4">
                  <h2 className="text-xl font-bold text-gray-100">Live Bin Status</h2>
                  <button className="text-sm text-primary hover:text-green-400">View All</button>
                </div>
                {loading ? (
                  <div className="text-center text-gray-400 py-8">Loading bins...</div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {bins.slice(0, 1).map(bin => (
                      <BinCard key={bin.id} bin={bin} />
                    ))}
                    {bins.length === 0 && <div className="text-gray-400 col-span-2 text-center py-4">No bins found.</div>}
                  </div>
                )}
              </div>

              {/* Charts & Map Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <GraphCard bins={bins} historyData={historyData} />
                <RouteOptimization />
              </div>

              {/* NEW: Waste Classification Section */}
              <div className="space-y-4">
                <div className="flex justify-between items-end mb-2">
                  <h2 className="text-xl font-bold text-gray-100">AI Waste Classification</h2>
                  <span className="text-xs text-primary font-mono">MULTI_BIN_MODE: ACTIVE</span>
                </div>
                
                <div className="space-y-8">
                  {Object.values(classifications).map((cls) => (
                    <div key={cls.binId} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <ClassificationCard 
                        binId={cls.binId}
                        organic={cls.organic} 
                        inorganic={cls.inorganic} 
                        lastUpdated={cls.lastUpdated}
                      />
                      <ClassificationChart 
                        binId={cls.binId}
                        organic={cls.organic} 
                        inorganic={cls.inorganic} 
                      />
                    </div>
                  ))}
                  {Object.keys(classifications).length === 0 && (
                    <div className="text-center text-gray-500 py-8 glass rounded-xl border border-dashed border-gray-800">
                      Waiting for sensor data from bins...
                    </div>
                  )}
                </div>
              </div>


            </div>

            {/* Right Column (Side Panel) */}
            <div className="space-y-6 flex flex-col h-full">
              
              {anyCritical ? (
                <>
                  {/* AI Prediction Panel */}
                  <div className="h-[250px] shrink-0">
                    <PredictionPanel setInsights={setInsights} setPredictionsData={setPredictionsData} />
                  </div>

                  {/* AI Insights Panel */}
                  <div className="shrink-0">
                    <AIInsights insights={insights} />
                  </div>

                  {/* Live Risk Cards */}
                  <div className="glass p-6 rounded-xl border border-gray-800 flex-1 overflow-y-auto custom-scrollbar">
                    <div className="flex justify-between items-end mb-4 sticky top-0 bg-[#0f172a] z-10 pb-2">
                      <h3 className="text-lg font-semibold text-gray-100">Live Risk Status</h3>
                      <span className="bg-alert/20 text-alert text-xs px-2 py-1 rounded-full">{predictionsData.filter(p => p.riskLevel === 'Critical').length} Critical</span>
                    </div>
                    <div className="space-y-3">
                      {predictionsData.length === 0 ? (
                        <div className="text-sm text-gray-400 text-center py-4">Waiting for predictions...</div>
                      ) : (
                        predictionsData.map(pred => (
                          <RiskCard 
                            key={pred.binId} 
                            binId={pred.binId} 
                            riskLevel={pred.riskLevel} 
                            message={pred.message} 
                          />
                        ))
                      )}
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex flex-col space-y-6 h-full">
                   {/* Hidden trigger for prediction panel to ensure it still fetches data */}
                   <div className="hidden">
                      <PredictionPanel setInsights={setInsights} setPredictionsData={setPredictionsData} />
                   </div>
                   
                   <div className="glass p-6 rounded-3xl border border-gray-800 flex flex-col items-center justify-center text-center space-y-3 bg-primary/5 min-h-[225px]">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center border border-primary/20 animate-pulse">
                         <BiCheckCircle className="text-2xl text-primary" />
                      </div>
                      <div>
                        <h3 className="text-lg font-black text-white uppercase tracking-tight">Optimal City Status</h3>
                        <p className="text-[10px] text-gray-400 mt-1 max-w-[200px] mx-auto leading-relaxed">
                          AI Neural Engine confirms all monitored bins are safe.
                        </p>
                      </div>
                      <div className="pt-2 flex gap-2">
                        <span className="px-2 py-0.5 bg-gray-800/50 rounded-full text-[8px] text-primary font-bold border border-primary/20">NEURAL: READY</span>
                        <span className="px-2 py-0.5 bg-gray-800/50 rounded-full text-[8px] text-primary font-bold border border-primary/20">MODELS: ACTIVE</span>
                      </div>
                   </div>

                   {/* Liquid Detection Analysis Moved Here */}
                   <div className="space-y-4 mt-6 min-h-[350px] flex flex-col">
                      <div className="flex justify-between items-end mb-2 px-1">
                        <h3 className="text-lg font-black text-white uppercase tracking-tight">Moisture Analysis</h3>
                        <span className="text-[10px] text-blue-400 font-mono font-bold">HYDROSENSE: ACTIVE</span>
                      </div>
                      <div className="flex-1">
                        <LiquidDetectionCard liquidData={liquidStates} />
                      </div>
                   </div>
                </div>
              )}

            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;

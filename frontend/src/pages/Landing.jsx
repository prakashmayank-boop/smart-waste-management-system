import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { BiBrain, BiMap, BiBell, BiBarChartSquare } from 'react-icons/bi';

const Landing = () => {
  return (
    <div className="min-h-screen bg-background text-gray-100 font-sans selection:bg-primary selection:text-white">
      {/* Navbar Simple for Landing */}
      <nav className="p-6 flex justify-between items-center max-w-7xl mx-auto">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-bold text-2xl shadow-[0_0_15px_rgba(34,197,94,0.5)]">
            S
          </div>
          <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
            SmartWaste
          </span>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-20 pb-64 overflow-hidden">
        {/* Background Glows */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[100px] -z-10"></div>
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[80px] -z-10"></div>

        <div className="max-w-7xl mx-auto px-6 text-center z-10 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
              Smart Urban <br/>
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-green-400 to-secondary">
                Waste Intelligence
              </span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
              Empowering cities with AI-driven monitoring, predictive analytics, and smart route optimization for a cleaner, greener tomorrow.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/dashboard" className="px-8 py-4 rounded-full bg-primary text-white font-bold text-lg transition-all shadow-[0_0_20px_rgba(34,197,94,0.4)] hover:shadow-[0_0_30px_rgba(34,197,94,0.7)] hover:-translate-y-1 w-full sm:w-auto">
                Start Monitoring
              </Link>
              <a href="#features" className="px-8 py-4 rounded-full bg-gray-800 text-white font-bold text-lg hover:bg-gray-700 transition-all w-full sm:w-auto border border-gray-700">
                Explore Features
              </a>
            </div>
          </motion.div>

          {/* Hero Section Content (No Mockup) */}

        </div>
      </section>

      {/* Problem/Solution Features Section */}
      <section id="features" className="py-48 bg-gray-900/50 relative border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">The Solution to <span className="text-primary">Urban Waste</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Traditional waste collection is inefficient. We use IoT and AI to optimize the entire process.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <BiBarChartSquare/>, title: "Real-time Monitoring", desc: "Track bin fill levels instantly across the entire city grid." },
              { icon: <BiBrain/>, title: "AI Prediction", desc: "Forecast overflow events before they happen using machine learning." },
              { icon: <BiBell/>, title: "Smart Alerts", desc: "Get instant notifications for critical bins and anomalies." },
              { icon: <BiMap/>, title: "Route Optimization", desc: "Save fuel and time with dynamically generated collection routes." },
            ].map((feature, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className="glass p-6 rounded-2xl border border-gray-800 hover:border-primary/50 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center text-2xl text-primary mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack Footer */}
      <footer className="py-12 border-t border-gray-800 text-center text-gray-500">
        <p className="mb-4 text-sm font-semibold tracking-wider uppercase text-gray-600">Powered By</p>
        <div className="flex justify-center space-x-6">
           <span className="hover:text-primary transition-colors cursor-pointer">React</span>
           <span className="hover:text-primary transition-colors cursor-pointer">Tailwind CSS</span>
           <span className="hover:text-primary transition-colors cursor-pointer">Framer Motion</span>
           <span className="hover:text-primary transition-colors cursor-pointer">Recharts</span>
        </div>
        <p className="mt-8 text-xs">© 2024 SmartWaste Hackathon Project.</p>
      </footer>
    </div>
  );
};

export default Landing;

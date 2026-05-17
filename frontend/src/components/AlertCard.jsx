import React from 'react';
import { motion } from 'framer-motion';
import { BiErrorCircle, BiInfoCircle, BiCheckCircle } from 'react-icons/bi';

const AlertCard = ({ alert }) => {
  const getIcon = () => {
    switch (alert.type) {
      case 'urgent': return <BiErrorCircle className="text-3xl text-alert" />;
      case 'warning': return <BiInfoCircle className="text-3xl text-yellow-500" />;
      case 'info': return <BiCheckCircle className="text-3xl text-primary" />;
      default: return <BiInfoCircle className="text-3xl text-secondary" />;
    }
  };

  const getBorderColor = () => {
    switch (alert.type) {
      case 'urgent': return 'border-alert/30';
      case 'warning': return 'border-yellow-500/30';
      case 'info': return 'border-primary/30';
      default: return 'border-secondary/30';
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className={`glass p-4 rounded-xl border-l-4 ${getBorderColor()} mb-4 flex items-start space-x-4`}
    >
      <div className="flex-shrink-0 mt-1">
        {getIcon()}
      </div>
      <div className="flex-1">
        <div className="flex justify-between items-start">
          <h4 className="text-gray-100 font-semibold">{alert.title}</h4>
          <span className="text-xs text-gray-500">{alert.time}</span>
        </div>
        <p className="text-sm text-gray-400 mt-1">{alert.description}</p>
      </div>
    </motion.div>
  );
};

export default AlertCard;

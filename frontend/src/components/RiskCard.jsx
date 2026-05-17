import React from 'react';
import { BiErrorCircle, BiCheckCircle, BiInfoCircle } from 'react-icons/bi';

const RiskCard = ({ binId, riskLevel, message }) => {
  const isCritical = riskLevel === 'Critical';
  const isMedium = riskLevel === 'Medium';
  
  const getColors = () => {
    if (isCritical) return 'bg-red-900/40 border-red-500 text-red-100';
    if (isMedium) return 'bg-yellow-900/40 border-yellow-500 text-yellow-100';
    return 'bg-green-900/40 border-green-500 text-green-100';
  };

  const getIcon = () => {
    if (isCritical) return <BiErrorCircle className="text-2xl text-red-400" />;
    if (isMedium) return <BiInfoCircle className="text-2xl text-yellow-400" />;
    return <BiCheckCircle className="text-2xl text-green-400" />;
  };

  return (
    <div className={`flex items-start gap-3 p-3 rounded-lg border ${getColors()} ${isCritical ? 'animate-pulse shadow-[0_0_15px_rgba(239,68,68,0.3)]' : ''}`}>
      <div className="mt-0.5">
        {getIcon()}
      </div>
      <div>
        <h4 className="font-bold text-sm">Bin {binId} - <span className="uppercase">{riskLevel}</span></h4>
        <p className="text-xs opacity-90 mt-1">{message}</p>
      </div>
    </div>
  );
};

export default RiskCard;

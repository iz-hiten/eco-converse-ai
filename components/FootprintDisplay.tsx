
import React from 'react';
import { FootprintData, FootprintCategory } from '../types';
import { CarIcon, BoltIcon, UtensilsIcon, ShoppingBagIcon } from './Icons';

interface FootprintDisplayProps {
  data: FootprintData;
}

const categoryDetails: Record<FootprintCategory, { name: string; color: string; icon: React.FC<{className:string}> }> = {
  transport: { name: 'Transport', color: 'bg-blue-500', icon: CarIcon },
  energy: { name: 'Energy', color: 'bg-yellow-500', icon: BoltIcon },
  diet: { name: 'Diet', color: 'bg-red-500', icon: UtensilsIcon },
  goods: { name: 'Goods', color: 'bg-purple-500', icon: ShoppingBagIcon },
};


const FootprintDisplay: React.FC<FootprintDisplayProps> = ({ data }) => {
  const formattedTotal = data.total.toLocaleString(undefined, { maximumFractionDigits: 0 });

  return (
    <div className="p-6 bg-white rounded-xl shadow-md border border-gray-200">
      <h2 className="text-lg font-semibold text-eco-brown mb-1">Your Estimated Footprint</h2>
      <p className="text-xs text-gray-500 mb-4">Calculated in real-time based on your answers.</p>
      <div className="text-center bg-eco-green/10 p-4 rounded-lg mb-6">
        <p className="text-4xl font-bold text-eco-green-dark">{formattedTotal}</p>
        <p className="text-sm text-eco-green-dark/80 font-medium">kg CO₂e per year</p>
      </div>
      
      <div className="space-y-4">
        <h3 className="text-md font-semibold text-eco-brown mb-2">Breakdown by Category</h3>
        {Object.keys(categoryDetails).map((key) => {
          const category = key as FootprintCategory;
          const value = data[category];
          const percentage = data.total > 0 ? (value / data.total) * 100 : 0;
          const details = categoryDetails[category];
          const Icon = details.icon;

          return (
            <div key={category}>
              <div className="flex justify-between items-center mb-1">
                 <div className="flex items-center gap-2">
                    <Icon className="w-4 h-4 text-eco-brown/70" />
                    <span className="text-sm font-medium text-eco-brown">{details.name}</span>
                 </div>
                <span className="text-sm font-semibold text-eco-brown">{value.toFixed(0)} kg</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div 
                  className={`${details.color} h-2.5 rounded-full transition-all duration-500 ease-out`}
                  style={{ width: `${percentage}%` }}
                ></div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default FootprintDisplay;

import React from 'react';
import { InvestmentParams, PortfolioType } from '../types';
import { Icons } from './Icons';

interface CalculatorProps {
  params: InvestmentParams;
  setParams: React.Dispatch<React.SetStateAction<InvestmentParams>>;
}

export const Calculator: React.FC<CalculatorProps> = ({ params, setParams }) => {
  const handleChange = (field: keyof InvestmentParams, value: number | string) => {
    // Ensure we always convert to number for numeric fields
    const numValue = typeof value === 'string' ? parseFloat(value) || 0 : value;
    setParams(prev => ({ ...prev, [field]: numValue }));
  };

  const getRateForType = (type: PortfolioType): number => {
    switch (type) {
      case PortfolioType.CONSERVATIVE: return 4;
      case PortfolioType.BALANCED: return 7;
      case PortfolioType.ETHICAL: return 7.5; // Slightly optimistic for the sake of the theme!
      case PortfolioType.AGGRESSIVE: return 10;
      default: return 7;
    }
  };

  const handleTypeChange = (type: PortfolioType) => {
    setParams(prev => ({
      ...prev,
      portfolioType: type,
      interestRate: getRateForType(type)
    }));
  };

  return (
    <div className="bg-white p-6 md:p-8 rounded-xl shadow-xl border-t-8 border-ust-purple">
      <h3 className="text-2xl font-serif font-bold text-ust-purple mb-8 flex items-center gap-3 border-b border-gray-100 pb-4">
        <Icons.Activity className="w-7 h-7" />
        Investment Scenario
      </h3>

      <div className="space-y-8">
        
        {/* Initial Investment */}
        <div className="bg-gray-50 p-5 rounded-xl border border-gray-200 hover:border-ust-purple/30 transition-colors shadow-sm">
          <label className="block text-base font-bold text-gray-800 mb-3">Initial Savings</label>
          <div className="relative mb-4">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-bold text-lg">$</span>
            <input
              type="number"
              min="0"
              max="1000000"
              step="100"
              value={params.initialAmount}
              onChange={(e) => {
                const val = e.target.value === '' ? 0 : Math.max(0, Math.min(1000000, parseFloat(e.target.value) || 0));
                handleChange('initialAmount', val);
              }}
              className="w-full pl-10 pr-4 py-3 text-lg font-bold text-gray-900 bg-white border-2 border-gray-300 rounded-lg focus:ring-4 focus:ring-ust-purple/20 focus:border-ust-purple outline-none transition-all shadow-inner"
            />
          </div>
          <input
            type="range"
            min="0"
            max="50000"
            step="100"
            value={params.initialAmount}
            onChange={(e) => handleChange('initialAmount', Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-ust-purple"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-2 font-medium">
            <span>$0</span>
            <span>$50k+</span>
          </div>
        </div>

        {/* Monthly Contribution */}
        <div className="bg-gray-50 p-5 rounded-xl border border-gray-200 hover:border-ust-purple/30 transition-colors shadow-sm">
          <label className="block text-base font-bold text-gray-800 mb-3">Monthly Contribution</label>
          <div className="relative mb-4">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-bold text-lg">$</span>
            <input
              type="number"
              min="0"
              max="10000"
              step="50"
              value={params.monthlyContribution}
              onChange={(e) => {
                const val = e.target.value === '' ? 0 : Math.max(0, Math.min(10000, parseFloat(e.target.value) || 0));
                handleChange('monthlyContribution', val);
              }}
              className="w-full pl-10 pr-4 py-3 text-lg font-bold text-gray-900 bg-white border-2 border-gray-300 rounded-lg focus:ring-4 focus:ring-ust-purple/20 focus:border-ust-purple outline-none transition-all shadow-inner"
            />
          </div>
          <input
            type="range"
            min="0"
            max="5000"
            step="50"
            value={params.monthlyContribution}
            onChange={(e) => handleChange('monthlyContribution', Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-ust-purple"
          />
           <div className="flex justify-between text-xs text-gray-500 mt-2 font-medium">
            <span>$0/mo</span>
            <span>$5k/mo</span>
          </div>
        </div>

        {/* Years to Grow */}
        <div className="bg-gray-50 p-5 rounded-xl border border-gray-200 hover:border-ust-purple/30 transition-colors shadow-sm">
          <div className="flex justify-between items-center mb-3">
            <label className="block text-base font-bold text-gray-800">Years to Grow</label>
            <span className="bg-ust-purple text-white px-4 py-1.5 rounded-full text-base font-bold shadow-md">
              {params.years} Years
            </span>
          </div>
          <input
            type="range"
            min="5"
            max="50"
            step="1"
            value={params.years}
            onChange={(e) => handleChange('years', Number(e.target.value))}
            className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-ust-purple mt-2"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-2 font-medium">
            <span>5 Years</span>
            <span>50 Years</span>
          </div>
        </div>

        {/* Portfolio Type */}
        <div>
          <label className="block text-lg font-serif font-bold text-ust-purple mb-4">Portfolio Strategy</label>
          <div className="grid grid-cols-1 gap-3">
            {Object.values(PortfolioType).map((type) => {
              const isSelected = params.portfolioType === type;
              return (
                <button
                  key={type}
                  onClick={() => handleTypeChange(type)}
                  className={`relative text-left px-5 py-4 rounded-xl text-sm transition-all duration-200 border-2 group ${
                    isSelected
                      ? 'bg-ust-purple text-white border-ust-purple shadow-lg transform scale-[1.02] z-10'
                      : 'bg-white text-gray-700 border-gray-200 hover:border-ust-purple/50 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className={`font-bold text-base ${isSelected ? 'text-white' : 'text-gray-800'}`}>
                      {type.split('(')[0].trim()}
                    </span>
                    <span className={`text-xs font-bold px-2 py-1 rounded ${isSelected ? 'bg-white/20' : 'bg-gray-100 text-gray-600'}`}>
                      {getRateForType(type)}% Returns
                    </span>
                  </div>
                  <span className={`block text-xs mt-1 font-medium ${isSelected ? 'text-white/80' : 'text-gray-500'}`}>
                   {type.includes('(') ? type.substring(type.indexOf('(')) : ''}
                  </span>
                  {isSelected && (
                    <div className="absolute top-0 right-0 -mt-2 -mr-2 bg-green-500 text-white rounded-full p-1 shadow-md border-2 border-white">
                      <Icons.Check className="w-4 h-4" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
};
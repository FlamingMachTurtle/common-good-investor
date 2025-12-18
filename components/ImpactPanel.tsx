import React from 'react';
import { Icons } from './Icons';

interface ImpactPanelProps {
  loading: boolean;
  impactData: any;
  finalAmount: number;
}

export const ImpactPanel: React.FC<ImpactPanelProps> = ({ loading, impactData, finalAmount }) => {
  if (loading) {
    return (
      <div className="bg-ust-purple/5 p-8 rounded-xl border border-ust-purple/20 flex flex-col items-center justify-center min-h-[300px] animate-pulse">
        <Icons.Leaf className="w-12 h-12 text-ust-purple mb-4 animate-bounce" />
        <p className="text-ust-purple font-medium">Consulting the Common Good Oracle...</p>
      </div>
    );
  }

  if (!impactData) {
    return (
      <div className="bg-gray-50 p-8 rounded-xl border border-gray-200 flex flex-col items-center justify-center min-h-[300px] text-center">
        <Icons.HeartHandshake className="w-12 h-12 text-gray-400 mb-4" />
        <h4 className="text-lg font-bold text-gray-600 mb-2">See Your Impact</h4>
        <p className="text-gray-500 text-sm max-w-md">
          Calculate your returns to see how your future wealth can serve the Common Good.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-green-600 min-h-[300px] flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-serif font-bold text-gray-800 flex items-center gap-2">
          <Icons.Globe className="w-6 h-6 text-green-600" />
          Impact Potential
        </h3>
        <div className="bg-green-100 px-3 py-1 rounded-full text-green-800 text-sm font-bold flex items-center gap-1">
          <Icons.Leaf className="w-4 h-4" />
          Score: {impactData.sustainabilityScore}/100
        </div>
      </div>

      <div className="mb-6">
        <p className="text-gray-700 italic font-serif text-lg leading-relaxed border-l-4 border-ust-purple pl-4">
          "{impactData.message}"
        </p>
      </div>

      <div className="mt-auto">
        <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wide mb-3">What ${finalAmount.toLocaleString()} could do:</h4>
        <ul className="space-y-3">
          {impactData.philanthropyOptions.map((option: string, idx: number) => (
            <li key={idx} className="flex items-start gap-3 bg-gray-50 p-3 rounded-lg hover:bg-green-50 transition-colors">
              <div className="mt-1 min-w-[20px]">
                <Icons.ShieldCheck className="w-5 h-5 text-ust-purple" />
              </div>
              <span className="text-gray-700 text-sm font-medium">{option}</span>
            </li>
          ))}
        </ul>
      </div>
      
      <div className="mt-4 text-xs text-gray-400 text-right">
        Analysis based on {impactData.scoreReason}
      </div>
    </div>
  );
};
import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';
import { YearlyResult } from '../types';

interface ChartProps {
  data: YearlyResult[];
}

export const Chart: React.FC<ChartProps> = ({ data }) => {
  const formatCurrency = (value: number) => {
    if (value >= 1000000) return `$${(value / 1000000).toFixed(1)}M`;
    if (value >= 1000) return `$${(value / 1000).toFixed(0)}k`;
    return `$${value}`;
  };

  return (
    <div className="h-[400px] w-full bg-white p-4 rounded-xl shadow-lg border border-gray-100">
      <div className="flex items-center justify-between mb-4 ml-2">
         <h3 className="text-lg font-serif font-bold text-gray-800">Projected Growth</h3>
         <div className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
           Compounded Monthly
         </div>
      </div>
     
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{
            top: 10,
            right: 30,
            left: 0,
            bottom: 0,
          }}
        >
          <defs>
            <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#502D7F" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#502D7F" stopOpacity={0.1}/>
            </linearGradient>
            <linearGradient id="colorSavings" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#CBD5E1" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#CBD5E1" stopOpacity={0.1}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
          <XAxis 
            dataKey="year" 
            tick={{ fill: '#666', fontSize: 12 }}
            tickMargin={10}
          />
          <YAxis 
            tickFormatter={formatCurrency}
            tick={{ fill: '#666', fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip 
            formatter={(value: number, name: string) => {
              const labelMap: { [key: string]: string } = {
                'amount': 'Investment Value',
                'savingsAmount': 'Standard Savings',
                'invested': 'Your Contributions'
              };
              return [`$${value.toLocaleString()}`, labelMap[name] || name];
            }}
            labelFormatter={(label) => `Year: ${label}`}
            contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #eee', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
          />
          <Legend />
          <Area 
            type="monotone" 
            dataKey="amount" 
            name="Investment Strategy" 
            stroke="#502D7F" 
            strokeWidth={3}
            fillOpacity={1} 
            fill="url(#colorAmount)" 
          />
           <Area 
            type="monotone" 
            dataKey="savingsAmount" 
            name="Standard Savings Account" 
            stroke="#94A3B8" 
            strokeWidth={2}
            strokeDasharray="5 5"
            fillOpacity={1} 
            fill="url(#colorSavings)" 
          />
          <Area 
            type="monotone" 
            dataKey="invested" 
            name="Your Contributions" 
            stroke="#64748B" 
            fillOpacity={0} 
            strokeOpacity={0.5}
            fill="transparent" 
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function Analytics() {
  const data = [
    { month: 'Jan', income: 4500, expenses: 3200 },
    { month: 'Feb', income: 5200, expenses: 3800 },
    { month: 'Mar', income: 4800, expenses: 3500 },
    { month: 'Apr', income: 5500, expenses: 4000 },
    { month: 'May', income: 6000, expenses: 4200 },
    { month: 'Jun', income: 5800, expenses: 3900 },
    { month: 'Jul', income: 6200, expenses: 4500 },
    { month: 'Aug', income: 5900, expenses: 4100 },
    { month: 'Sep', income: 6500, expenses: 4800 },
    { month: 'Oct', income: 6800, expenses: 5000 },
    { month: 'Nov', income: 7000, expenses: 5200 },
    { month: 'Dec', income: 7500, expenses: 5500 }
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white px-4 py-3 rounded-lg shadow-lg border border-slate-200">
          <p className="font-semibold text-slate-800 mb-2">{label}</p>
          <p className="text-green-600 text-sm">Income: ${payload[0].value.toLocaleString()}</p>
          <p className="text-red-600 text-sm">Expenses: ${payload[1].value.toLocaleString()}</p>
          <p className="text-blue-600 text-sm font-semibold mt-1">
            Net: ${(payload[0].value - payload[1].value).toLocaleString()}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
      <div className="mb-6">
        <h3 className="text-lg font-bold text-slate-800 mb-1">Monthly Income vs Expenses</h3>
        <p className="text-sm text-slate-500">Financial performance over the past 12 months</p>
      </div>
      
      <ResponsiveContainer width="100%" height={350}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis 
            dataKey="month" 
            tick={{ fill: '#64748b', fontSize: 12 }}
            axisLine={{ stroke: '#e2e8f0' }}
          />
          <YAxis 
            tick={{ fill: '#64748b', fontSize: 12 }}
            axisLine={{ stroke: '#e2e8f0' }}
            tickFormatter={(value) => `$${value / 1000}k`}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(203, 213, 225, 0.3)' }} />
          <Legend 
            wrapperStyle={{ paddingTop: '20px' }}
            iconType="circle"
            formatter={(value) => <span className="text-sm text-slate-600">{value}</span>}
          />
          <Bar 
            dataKey="income" 
            fill="#10b981" 
            radius={[8, 8, 0, 0]}
            name="Income"
          />
          <Bar 
            dataKey="expenses" 
            fill="#f43f5e" 
            radius={[8, 8, 0, 0]}
            name="Expenses"
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

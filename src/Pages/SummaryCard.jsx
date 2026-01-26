import React from 'react';

export default function SummaryCard({ title, amount, icon: Icon, change, bgColor, iconColor, textColor }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className={`w-12 h-12 ${bgColor} rounded-xl flex items-center justify-center`}>
          <Icon className={`w-6 h-6 ${iconColor}`} />
        </div>
        {change && (
          <span className={`text-sm font-semibold px-2 py-1 rounded-lg ${
            change.startsWith('+') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
          }`}>
            {change}
          </span>
        )}
      </div>
      
      <h3 className="text-slate-500 text-sm font-medium mb-2">{title}</h3>
      <p className={`text-3xl font-bold ${textColor}`}>
        ${amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
      </p>
      
      <p className="text-xs text-slate-400 mt-2">vs last month</p>
    </div>
  );
}

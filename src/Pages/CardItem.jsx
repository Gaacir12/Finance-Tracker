import React from 'react';
import { Wifi } from 'lucide-react';

export default function CardItem({ type, cardHolder, balance, cardNumber, expiry }) {
  const isVisa = type === 'visa';
  
  return (
    <div 
      className={`relative rounded-2xl p-6 text-white shadow-2xl overflow-hidden ${
        isVisa 
          ? 'bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700' 
          : 'bg-gradient-to-br from-orange-500 via-red-500 to-pink-600'
      }`}
    >
      {/* Background Patterns */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full -translate-y-32 translate-x-32"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white rounded-full translate-y-24 -translate-x-24"></div>
      </div>

      {/* Card Content */}
      <div className="relative z-10">
        {/* Top Section - Chip & Contactless */}
        <div className="flex items-start justify-between mb-8">
          <div className="w-12 h-10 bg-gradient-to-br from-yellow-300 to-yellow-500 rounded-lg shadow-lg"></div>
          <Wifi className="w-6 h-6 rotate-90 opacity-80" />
        </div>

        {/* Card Type Logo */}
        <div className="mb-6">
          {isVisa ? (
            <div className="text-3xl font-bold italic tracking-wider">VISA</div>
          ) : (
            <div className="flex gap-[-8px] items-center">
              <div className="w-10 h-10 bg-red-500 rounded-full"></div>
              <div className="w-10 h-10 bg-orange-400 rounded-full -ml-4"></div>
            </div>
          )}
        </div>

        {/* Card Number */}
        <div className="mb-6">
          <div className="flex gap-3 text-xl font-mono tracking-wider">
            <span>••••</span>
            <span>••••</span>
            <span>••••</span>
            <span className="font-bold">{cardNumber}</span>
          </div>
        </div>

        {/* Balance */}
        <div className="mb-4">
          <p className="text-xs opacity-70 mb-1">Available Balance</p>
          <p className="text-2xl font-bold">${balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
        </div>

        {/* Card Holder & Expiry */}
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs opacity-70 mb-1">Card Holder</p>
            <p className="font-semibold text-sm">{cardHolder.toUpperCase()}</p>
          </div>
          <div className="text-right">
            <p className="text-xs opacity-70 mb-1">Expires</p>
            <p className="font-semibold text-sm">{expiry}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

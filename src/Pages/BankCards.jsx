import React from 'react';
import { Plus, Eye, EyeOff, Wifi } from 'lucide-react';

export default function BankCards() {
  const [showBalance1, setShowBalance1] = React.useState(true);
  const [showBalance2, setShowBalance2] = React.useState(true);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 border-2 border-cyan-200 shadow-xl shadow-cyan-500/20">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-bold text-slate-800">My Cards</h2>
            <p className="text-sm text-slate-500">Connected bank accounts</p>
          </div>
          <button className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg hover:scale-110 transition-transform">
            <Plus className="w-5 h-5" />
          </button>
        </div>

        {/* Mastercard */}
        <div className="relative bg-gradient-to-br from-orange-500 via-red-500 to-pink-600 rounded-2xl p-6 text-white mb-4 shadow-2xl overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full -translate-y-32 translate-x-32"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white rounded-full translate-y-24 -translate-x-24"></div>
          </div>

          {/* Card Content */}
          <div className="relative z-10">
            {/* Chip and Contactless */}
            <div className="flex items-start justify-between mb-8">
              <div className="w-12 h-10 bg-gradient-to-br from-yellow-300 to-yellow-500 rounded-lg"></div>
              <Wifi className="w-6 h-6 rotate-90" />
            </div>

            {/* Card Number */}
            <div className="mb-6">
              <div className="flex gap-3 text-xl font-mono tracking-wider">
                <span>••••</span>
                <span>••••</span>
                <span>••••</span>
                <span className="font-bold">4829</span>
              </div>
            </div>

            {/* Card Details */}
            <div className="flex items-end justify-between">
              <div>
                <p className="text-xs opacity-70 mb-1">Card Holder</p>
                <p className="font-semibold">Mohamud Abdi</p>
              </div>
              <div className="text-right">
                <p className="text-xs opacity-70 mb-1">Expires</p>
                <p className="font-semibold">12/28</p>
              </div>
            </div>

            {/* Mastercard Logo */}
            <div className="absolute top-6 right-6 flex gap-[-8px]">
              <div className="w-10 h-10 bg-red-500 rounded-full opacity-90"></div>
              <div className="w-10 h-10 bg-orange-400 rounded-full -ml-4 opacity-90"></div>
            </div>
          </div>
        </div>

        {/* Balance for Mastercard */}
        <div className="bg-gradient-to-r from-orange-50 to-pink-50 rounded-xl p-4 mb-6 border border-orange-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-600 mb-1">Available Balance</p>
              <p className="text-2xl font-bold text-slate-800">
                {showBalance1 ? '$8,450.80' : '••••••'}
              </p>
            </div>
            <button
              onClick={() => setShowBalance1(!showBalance1)}
              className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-slate-600 hover:bg-orange-100 transition-colors shadow-sm"
            >
              {showBalance1 ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Visa Card */}
        <div className="relative bg-gradient-to-br from-indigo-600 via-blue-600 to-cyan-600 rounded-2xl p-6 text-white mb-4 shadow-2xl overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-56 h-56 bg-white rounded-full -translate-y-28 -translate-x-28"></div>
            <div className="absolute bottom-0 right-0 w-40 h-40 bg-white rounded-full translate-y-20 translate-x-20"></div>
          </div>

          {/* Card Content */}
          <div className="relative z-10">
            {/* Chip and Contactless */}
            <div className="flex items-start justify-between mb-8">
              <div className="w-12 h-10 bg-gradient-to-br from-yellow-300 to-yellow-500 rounded-lg"></div>
              <Wifi className="w-6 h-6 rotate-90" />
            </div>

            {/* Card Number */}
            <div className="mb-6">
              <div className="flex gap-3 text-xl font-mono tracking-wider">
                <span>••••</span>
                <span>••••</span>
                <span>••••</span>
                <span className="font-bold">2847</span>
              </div>
            </div>

            {/* Card Details */}
            <div className="flex items-end justify-between">
              <div>
                <p className="text-xs opacity-70 mb-1">Card Holder</p>
                <p className="font-semibold">Mohamud Abdi</p>
              </div>
              <div className="text-right">
                <p className="text-xs opacity-70 mb-1">Expires</p>
                <p className="font-semibold">09/27</p>
              </div>
            </div>

            {/* Visa Logo */}
            <div className="absolute top-6 right-6">
              <div className="text-3xl font-bold italic tracking-wider">VISA</div>
            </div>
          </div>
        </div>

        {/* Balance for Visa */}
        <div className="bg-gradient-to-r from-indigo-50 to-cyan-50 rounded-xl p-4 border border-indigo-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-600 mb-1">Available Balance</p>
              <p className="text-2xl font-bold text-slate-800">
                {showBalance2 ? '$12,890.45' : '••••••'}
              </p>
            </div>
            <button
              onClick={() => setShowBalance2(!showBalance2)}
              className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-slate-600 hover:bg-indigo-100 transition-colors shadow-sm"
            >
              {showBalance2 ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-2xl p-6 border-2 border-emerald-200 shadow-xl shadow-emerald-500/20">
        <h3 className="font-bold text-slate-800 mb-4">Quick Actions</h3>
        <div className="space-y-3">
          <button className="w-full flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-indigo-500 to-indigo-600 text-white rounded-xl hover:shadow-lg transition-all">
            <Plus className="w-5 h-5" />
            <span className="font-medium">Add New Card</span>
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-xl hover:shadow-lg transition-all">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
            </svg>
            <span className="font-medium">Transfer Money</span>
          </button>
        </div>
      </div>
    </div>
  );
}

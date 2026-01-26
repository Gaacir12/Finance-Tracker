import React from 'react';
import { 
  ShoppingBag, 
  Utensils, 
  Car, 
  Home,
  Laptop,
  Film,
  Coffee,
  DollarSign,
  Smartphone,
  Plane
} from 'lucide-react';

export default function TransactionTable() {
  const transactions = [
    {
      id: 1,
      name: 'Grocery Shopping',
      date: 'Jan 25, 2026',
      amount: -156.80,
      status: 'Completed',
      category: 'Food & Dining',
      icon: ShoppingBag,
      iconColor: 'bg-orange-100 text-orange-600'
    },
    {
      id: 2,
      name: 'Salary Deposit',
      date: 'Jan 25, 2026',
      amount: 5000.00,
      status: 'Completed',
      category: 'Income',
      icon: DollarSign,
      iconColor: 'bg-green-100 text-green-600'
    },
    {
      id: 3,
      name: 'Restaurant - Italian Bistro',
      date: 'Jan 24, 2026',
      amount: -89.50,
      status: 'Completed',
      category: 'Food & Dining',
      icon: Utensils,
      iconColor: 'bg-purple-100 text-purple-600'
    },
    {
      id: 4,
      name: 'Gas Station',
      date: 'Jan 24, 2026',
      amount: -65.00,
      status: 'Completed',
      category: 'Transportation',
      icon: Car,
      iconColor: 'bg-blue-100 text-blue-600'
    },
    {
      id: 5,
      name: 'Netflix Subscription',
      date: 'Jan 23, 2026',
      amount: -15.99,
      status: 'Pending',
      category: 'Entertainment',
      icon: Film,
      iconColor: 'bg-red-100 text-red-600'
    },
    {
      id: 6,
      name: 'Freelance Payment',
      date: 'Jan 22, 2026',
      amount: 850.00,
      status: 'Completed',
      category: 'Income',
      icon: Laptop,
      iconColor: 'bg-green-100 text-green-600'
    },
    {
      id: 7,
      name: 'Coffee Shop',
      date: 'Jan 22, 2026',
      amount: -7.50,
      status: 'Completed',
      category: 'Food & Dining',
      icon: Coffee,
      iconColor: 'bg-amber-100 text-amber-600'
    },
    {
      id: 8,
      name: 'Rent Payment',
      date: 'Jan 20, 2026',
      amount: -1200.00,
      status: 'Completed',
      category: 'Housing',
      icon: Home,
      iconColor: 'bg-indigo-100 text-indigo-600'
    },
    {
      id: 9,
      name: 'Phone Bill',
      date: 'Jan 19, 2026',
      amount: -55.00,
      status: 'Completed',
      category: 'Utilities',
      icon: Smartphone,
      iconColor: 'bg-cyan-100 text-cyan-600'
    },
    {
      id: 10,
      name: 'Flight Booking',
      date: 'Jan 18, 2026',
      amount: -450.00,
      status: 'Pending',
      category: 'Travel',
      icon: Plane,
      iconColor: 'bg-pink-100 text-pink-600'
    }
  ];

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-slate-800">Recent Transactions</h3>
        <button className="text-sm font-medium text-blue-600 hover:text-blue-700">
          View All
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-200">
              <th className="text-left py-3 px-4 text-sm font-semibold text-slate-600">Transaction</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-slate-600">Date</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-slate-600">Category</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-slate-600">Status</th>
              <th className="text-right py-3 px-4 text-sm font-semibold text-slate-600">Amount</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((transaction) => {
              const Icon = transaction.icon;
              
              return (
                <tr 
                  key={transaction.id} 
                  className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
                >
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 ${transaction.iconColor} rounded-xl flex items-center justify-center`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-medium text-slate-800">{transaction.name}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="text-sm text-slate-600">{transaction.date}</span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="text-sm text-slate-600">{transaction.category}</span>
                  </td>
                  <td className="py-4 px-4">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
                      transaction.status === 'Completed' 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {transaction.status}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <span className={`font-bold ${
                      transaction.amount > 0 ? 'text-green-600' : 'text-slate-800'
                    }`}>
                      {transaction.amount > 0 ? '+' : ''}${Math.abs(transaction.amount).toFixed(2)}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

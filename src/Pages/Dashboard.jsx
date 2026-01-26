import React from 'react';

import { Wallet, TrendingUp, TrendingDown } from 'lucide-react';
import SummaryCard from '../Pages/SummaryCard';
import CardItem from '../Pages/CardItem';
import Analytics from '../Pages/analytics';
import Charts from '../Pages/Charts';
import TransactionTable from '../Pages/TransactionTable';

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <SummaryCard
          title="Total Balance"
          amount={20671.25}
          icon={Wallet}
          change="+15.3%"
          bgColor="bg-blue-100"
          iconColor="text-blue-600"
          textColor="text-slate-800"
        />
        <SummaryCard
          title="Monthly Income"
          amount={7500.00}
          icon={TrendingUp}
          change="+12.5%"
          bgColor="bg-green-100"
          iconColor="text-green-600"
          textColor="text-green-600"
        />
        <SummaryCard
          title="Monthly Expenses"
          amount={5500.00}
          icon={TrendingDown}
          change="+8.2%"
          bgColor="bg-red-100"
          iconColor="text-red-600"
          textColor="text-red-600"
        />
      </div>

      {/* Cards and Balance Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Bank Cards */}
        <div className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <CardItem
              type="visa"
              cardHolder="Mohamud Abdi"
              balance={12450.50}
              cardNumber="4532"
              expiry="12/28"
            />
            <CardItem
              type="mastercard"
              cardHolder="Mohamud Abdi"
              balance={8220.75}
              cardNumber="5678"
              expiry="09/27"
            />
          </div>
          
          {/* Analytics Chart */}
          <Analytics />
        </div>

        {/* Balance Distribution Chart */}
        <div className="lg:col-span-1">
          <Charts />
        </div>
      </div>

      {/* Recent Transactions Table */}
      <TransactionTable />
    </div>
  );
}

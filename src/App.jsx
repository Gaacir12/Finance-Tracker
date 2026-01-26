import React, { useState } from 'react';
import Sidebar from './Pages/SideBar';
import Topbar from './Pages/TopBar';
import Dashboard from './Pages/Dashboard';


export default function App() {
  const [activePage, setActivePage] = useState('dashboard');

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Topbar />
        <main className="flex-1 overflow-auto p-6">
          <Dashboard />
        </main>
      </div>
    </div>
  );
}

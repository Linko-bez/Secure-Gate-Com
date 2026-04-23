import React, { useState } from 'react';
import { useVisitors } from './hooks/useVisitors';
import { CheckIn } from './components/CheckIn';
import { ActiveVisitors } from './components/ActiveVisitors';
import { Logs } from './components/Logs';
import { LayoutDashboard, UserPlus, History, ShieldCheck } from 'lucide-react';

type View = 'checkin' | 'active' | 'logs';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('checkin');
  const { visitors, addVisitor, checkOutVisitor, clearLogs } = useVisitors();

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900 font-sans">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 text-blue-600">
            <ShieldCheck size={32} />
            <h1 className="text-xl font-bold tracking-tight">SecureGate <span className="text-gray-400 font-normal">| Visitor Management</span></h1>
          </div>
          
          <nav className="flex gap-1 bg-gray-100 p-1 rounded-lg">
            <button
              onClick={() => setCurrentView('checkin')}
              className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
                currentView === 'checkin' 
                ? 'bg-white text-blue-600 shadow-sm' 
                : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <UserPlus size={16} /> Check-In
            </button>
            <button
              onClick={() => setCurrentView('active')}
              className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
                currentView === 'active' 
                ? 'bg-white text-blue-600 shadow-sm' 
                : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <LayoutDashboard size={16} /> Active
            </button>
            <button
              onClick={() => setCurrentView('logs')}
              className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
                currentView === 'logs' 
                ? 'bg-white text-blue-600 shadow-sm' 
                : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <History size={16} /> Logs
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {currentView === 'checkin' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="mb-8 text-center">
              <h2 className="text-3xl font-bold text-gray-800">Visitor Entry</h2>
              <p className="text-gray-500">Register new guests entering the facility</p>
            </div>
            <CheckIn onAddVisitor={addVisitor} />
          </div>
        )}

        {currentView === 'active' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="mb-8 text-center">
              <h2 className="text-3xl font-bold text-gray-800">Current Visitors</h2>
              <p className="text-gray-500">Manage visitors currently on site</p>
            </div>
            <ActiveVisitors visitors={visitors} onCheckOut={checkOutVisitor} />
          </div>
        )}

        {currentView === 'logs' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="mb-8 text-center">
              <h2 className="text-3xl font-bold text-gray-800">Visit Logs</h2>
              <p className="text-gray-500">Review historical entries and export reports</p>
            </div>
            <Logs visitors={visitors} onClearLogs={clearLogs} />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-auto py-6 text-center text-gray-400 text-sm">
        &copy; {new Date().getFullYear()} SecureGate Management System. All rights reserved.
      </footer>
    </div>
  );
}

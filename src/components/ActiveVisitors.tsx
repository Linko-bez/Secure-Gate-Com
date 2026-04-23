import React from 'react';
import { Visitor } from '../types';
import { Clock, LogOut, User, Building2 } from 'lucide-react';
import { format } from 'date-fns';

interface ActiveVisitorsProps {
  visitors: Visitor[];
  onCheckOut: (id: string) => void;
}

export const ActiveVisitors: React.FC<ActiveVisitorsProps> = ({ visitors, onCheckOut }) => {
  const activeVisitors = visitors.filter(v => !v.checkOutTime);

  if (activeVisitors.length === 0) {
    return (
      <div className="text-center p-12 bg-white rounded-xl shadow-md">
        <Clock size={48} className="mx-auto text-gray-400 mb-4" />
        <p className="text-gray-500 text-lg">No visitors currently in the building.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {activeVisitors.map(visitor => (
        <div key={visitor.id} className="bg-white p-6 rounded-xl shadow-md border-l-4 border-green-500 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                <User size={20} className="text-blue-500" /> {visitor.name}
              </h3>
              <span className="text-xs font-medium px-2 py-1 bg-green-100 text-green-700 rounded-full">
                Active
              </span>
            </div>
            <div className="space-y-2 text-sm text-gray-600">
              <p className="flex items-center gap-2">
                <Building2 size={16} /> <strong>Company:</strong> {visitor.company || 'N/A'}
              </p>
              <p className="flex items-center gap-2">
                <User size={16} /> <strong>Visiting:</strong> {visitor.visitedPerson}
              </p>
              <p className="flex items-center gap-2">
                <Clock size={16} /> <strong>Entered:</strong> {format(new Date(visitor.checkInTime), 'p')}
              </p>
            </div>
          </div>
          <button
            onClick={() => onCheckOut(visitor.id)}
            className="mt-6 w-full flex items-center justify-center gap-2 bg-red-50 text-red-600 py-2 rounded-md font-semibold hover:bg-red-100 transition-colors"
          >
            <LogOut size={18} /> Check Out
          </button>
        </div>
      ))}
    </div>
  );
};

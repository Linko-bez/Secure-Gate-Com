import React, { useState } from 'react';
import { Visitor } from '../types';
import { Download, Trash2, FileText, Calendar } from 'lucide-react';
import { format } from 'date-fns';

interface LogsProps {
  visitors: Visitor[];
  onClearLogs: () => void;
}

export const Logs: React.FC<LogsProps> = ({ visitors, onClearLogs }) => {
  const [filterMonth, setFilterMonth] = useState(format(new Date(), 'yyyy-MM'));

  const filteredVisitors = visitors.filter(v => v.date.startsWith(filterMonth));

  const exportToTxt = () => {
    if (filteredVisitors.length === 0) {
      alert('No entries for the selected month to export.');
      return;
    }

    let content = `VISITOR LOG REPORT - ${filterMonth}\n`;
    content += `====================================================================================================\n`;
    content += `Date       | Name            | Company         | Visited Person | Purpose              | In     | Out\n`;
    content += `----------------------------------------------------------------------------------------------------\n`;

    filteredVisitors.forEach(v => {
      const inTime = format(new Date(v.checkInTime), 'HH:mm');
      const outTime = v.checkOutTime ? format(new Date(v.checkOutTime), 'HH:mm') : 'Still In';
      content += `${v.date} | ${v.name.padEnd(15)} | ${(v.company || 'N/A').padEnd(15)} | ${v.visitedPerson.padEnd(13)} | ${v.purpose.substring(0, 20).padEnd(20)} | ${inTime} | ${outTime}\n`;
    });

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `visitor_logs_${filterMonth}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 rounded-xl shadow-sm">
        <div className="flex items-center gap-3">
          <Calendar size={20} className="text-blue-600" />
          <input
            type="month"
            className="p-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
            value={filterMonth}
            onChange={e => setFilterMonth(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={exportToTxt}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
          >
            <Download size={18} /> Export TXT
          </button>
          <button
            onClick={onClearLogs}
            className="flex items-center gap-2 bg-red-50 text-red-600 px-4 py-2 rounded-md hover:bg-red-100 transition-colors"
          >
            <Trash2 size={18} /> Clear All
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b">
                <th className="p-4 font-semibold text-gray-600">Date</th>
                <th className="p-4 font-semibold text-gray-600">Visitor</th>
                <th className="p-4 font-semibold text-gray-600">Visited Person</th>
                <th className="p-4 font-semibold text-gray-600">Time In</th>
                <th className="p-4 font-semibold text-gray-600">Time Out</th>
              </tr>
            </thead>
            <tbody>
              {filteredVisitors.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-gray-500">
                    No entries found for the selected month.
                  </td>
                </tr>
              ) : (
                filteredVisitors.map(v => (
                  <tr key={v.id} className="border-b hover:bg-gray-50 transition-colors">
                    <td className="p-4 text-sm text-gray-600">{v.date}</td>
                    <td className="p-4">
                      <div className="font-medium text-gray-800">{v.name}</div>
                      <div className="text-xs text-gray-500">{v.company || 'No company'}</div>
                    </td>
                    <td className="p-4 text-sm text-gray-600">{v.visitedPerson}</td>
                    <td className="p-4 text-sm text-gray-600">{format(new Date(v.checkInTime), 'p')}</td>
                    <td className="p-4 text-sm text-gray-600">
                      {v.checkOutTime ? format(new Date(v.checkOutTime), 'p') : (
                        <span className="text-green-600 font-medium">Active</span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

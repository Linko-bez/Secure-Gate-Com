import React, { useState } from 'react';
import { UserPlus, Building2, Phone, Target, User } from 'lucide-react';

interface CheckInProps {
  onAddVisitor: (visitor: any) => void;
}

export const CheckIn: React.FC<CheckInProps> = ({ onAddVisitor }) => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    purpose: '',
    visitedPerson: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.visitedPerson) {
      alert('Please fill in required fields');
      return;
    }
    onAddVisitor(formData);
    setFormData({ name: '', company: '', phone: '', purpose: '', visitedPerson: '' });
    alert('Visitor checked in successfully!');
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-xl shadow-md">
      <div className="flex items-center gap-3 mb-6 text-blue-600">
        <UserPlus size={28} />
        <h2 className="text-2xl font-bold">Visitor Check-In</h2>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <User size={16} /> Visitor Name *
            </label>
            <input
              type="text"
              required
              className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
              value={formData.name}
              onChange={e => setFormData({ ...formData, name: e.target.value })}
              placeholder="John Doe"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <Building2 size={16} /> Company
            </label>
            <input
              type="text"
              className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
              value={formData.company}
              onChange={e => setFormData({ ...formData, company: e.target.value })}
              placeholder="Acme Corp"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <Phone size={16} /> Phone Number
            </label>
            <input
              type="tel"
              className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
              value={formData.phone}
              onChange={e => setFormData({ ...formData, phone: e.target.value })}
              placeholder="+1 234 567 890"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <User size={16} /> Person to Visit *
            </label>
            <input
              type="text"
              required
              className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
              value={formData.visitedPerson}
              onChange={e => setFormData({ ...formData, visitedPerson: e.target.value })}
              placeholder="Jane Smith"
            />
          </div>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
            <Target size={16} /> Purpose of Visit
          </label>
          <textarea
            className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
            rows={3}
            value={formData.purpose}
            onChange={e => setFormData({ ...formData, purpose: e.target.value })}
            placeholder="Meeting regarding project X..."
          ></textarea>
        </div>
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-md font-semibold hover:bg-blue-700 transition-colors"
        >
          Check In Visitor
        </button>
      </form>
    </div>
  );
};

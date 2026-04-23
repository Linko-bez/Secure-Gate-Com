import { useState, useEffect } from 'react';
import { Visitor } from '../types';

export const useVisitors = () => {
  const [visitors, setVisitors] = useState<Visitor[]>([]);

  useEffect(() => {
    const savedVisitors = localStorage.getItem('visitor_logs');
    if (savedVisitors) {
      setVisitors(JSON.parse(savedVisitors));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('visitor_logs', JSON.stringify(visitors));
  }, [visitors]);

  const addVisitor = (visitor: Omit<Visitor, 'id' | 'checkInTime' | 'date'>) => {
    const now = new Date();
    const newVisitor: Visitor = {
      ...visitor,
      id: crypto.randomUUID(),
      checkInTime: now.toISOString(),
      date: now.toISOString().split('T')[0],
    };
    setVisitors(prev => [...prev, newVisitor]);
  };

  const checkOutVisitor = (id: string) => {
    const now = new Date();
    setVisitors(prev => 
      prev.map(v => v.id === id ? { ...v, checkOutTime: now.toISOString() } : v)
    );
  };

  const clearLogs = () => {
    if (confirm('Are you sure you want to clear all logs?')) {
      setVisitors([]);
    }
  };

  return { visitors, addVisitor, checkOutVisitor, clearLogs };
};

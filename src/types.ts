export interface Visitor {
  id: string;
  name: string;
  company: string;
  phone: string;
  purpose: string;
  visitedPerson: string;
  checkInTime: string; // ISO string
  checkOutTime?: string; // ISO string
  date: string; // YYYY-MM-DD
}

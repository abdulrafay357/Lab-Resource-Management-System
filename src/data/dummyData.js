export const INITIAL_EQUIPMENT = [
  { id: 1, name: 'Digital Oscilloscope', quantity: 15, category: 'Electronics', status: 'Available' },
  { id: 2, name: 'Centrifuge', quantity: 5, category: 'Biology', status: 'Available' },
  { id: 3, name: '3D Printer', quantity: 2, category: 'Engineering', status: 'Maintenance' },
  { id: 4, name: 'Microscope', quantity: 20, category: 'Biology', status: 'Available' },
  { id: 5, name: 'Spectrophotometer', quantity: 8, category: 'Chemistry', status: 'Available' },
];

export const INITIAL_LABS = [
  { id: 1, name: 'Physics Lab A', room: '301', building: 'Science Block' },
  { id: 2, name: 'Chemistry Lab B', room: '205', building: 'Main Building' },
  { id: 3, name: 'Computer Lab 1', room: '404', building: 'IT Block' },
];

export const INITIAL_REQUESTS = [
  { id: 1, student: 'John Doe', item: 'Digital Oscilloscope', date: '2026-05-12', status: 'Pending' },
  { id: 2, student: 'Jane Smith', item: 'Microscope', date: '2026-05-13', status: 'Approved' },
];

export const INITIAL_MAINTENANCE = [
  { id: 1, equipment: '3D Printer', issue: 'Extruder clogged', reportedBy: 'Staff Sarah', date: '2026-05-08', status: 'In Progress' },
];

export const USERS = [
  { id: 1, name: 'Admin User', email: 'admin@lab.edu', role: 'Admin' },
  { id: 2, name: 'Lab Staff', email: 'staff@lab.edu', role: 'Lab Staff' },
  { id: 3, name: 'Student One', email: 'student@lab.edu', role: 'Student' },
];

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { INITIAL_MAINTENANCE } from '../data/dummyData';
import '../styles/Common.css';

const Maintenance = () => {
  const [maintenance, setMaintenance] = useState(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem('lab_maintenance') : null;
    if (saved) {
      return JSON.parse(saved);
    }
    const initial = INITIAL_MAINTENANCE;
    if (typeof window !== 'undefined') {
      localStorage.setItem('lab_maintenance', JSON.stringify(initial));
    }
    return initial;
  });

  const handleUpdateStatus = (id) => {
    const nextStatus = {
      'Pending': 'In Progress',
      'In Progress': 'Completed',
      'Completed': 'Pending'
    };
    
    const updated = maintenance.map(item => 
      item.id === id ? { ...item, status: nextStatus[item.status] || 'Pending' } : item
    );
    
    setMaintenance(updated);
    localStorage.setItem('lab_maintenance', JSON.stringify(updated));
  };

  return (
    <div className="page-container">
      <header className="page-header">
        <div className="header-left">
          <h1>Maintenance Requests</h1>
          <p>Track and report damaged or malfunctioning equipment.</p>
        </div>
        <button className="btn-primary">
          <Plus size={18} />
          <span>Report Issue</span>
        </button>
      </header>

      <div className="card">
        <div className="table-responsive">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Equipment</th>
                <th>Issue Description</th>
                <th>Reported By</th>
                <th>Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {maintenance.map((item) => (
                <tr key={item.id}>
                  <td>
                    <div className="item-name">{item.equipment}</div>
                  </td>
                  <td>{item.issue}</td>
                  <td>{item.reportedBy}</td>
                  <td>{item.date}</td>
                  <td>
                    <span className={`status-badge ${item.status.toLowerCase().replace(' ', '-')}`}>
                      {item.status}
                    </span>
                  </td>
                  <td>
                    <button 
                      className="btn-outline" 
                      style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}
                      onClick={() => handleUpdateStatus(item.id)}
                    >
                      Update Status
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Maintenance;

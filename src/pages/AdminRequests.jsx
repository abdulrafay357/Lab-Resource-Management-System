import { useState, useEffect } from 'react';
import { CheckCircle, XCircle, AlertTriangle, Calendar } from 'lucide-react';
import { requestService } from '../services/api';
import '../styles/Common.css';

const AdminRequests = () => {
  const [requests, setRequests] = useState([]);
  const [bookingRequests, setBookingRequests] = useState([]);

  const fetchRequests = async () => {
    try {
      const response = await requestService.getAll();
      const all = response.data;
      setRequests(all.filter(r => r.type === 'Equipment'));
      setBookingRequests(all.filter(r => r.type === 'Lab'));
    } catch (error) {
      console.error('Failed to fetch requests', error);
    }
  };

  useEffect(() => {
    const loadRequests = async () => {
      await fetchRequests();
    };

    void loadRequests();
  }, []);

  const handleAction = async (id, action) => {
    try {
      await requestService.updateStatus(id, action);
      fetchRequests();
    } catch (error) {
      console.error('Update failed', error);
    }
  };

  const handleBookingAction = async (id, action) => {
    try {
      await requestService.updateStatus(id, action);
      fetchRequests();
    } catch (error) {
      console.error('Update failed', error);
    }
  };

  return (
    <div className="page-container">
      <header className="page-header">
        <div className="header-left">
          <h1>Admin Request Center</h1>
          <p>Review and manage student requests and reported issues.</p>
        </div>
      </header>

      <div className="grid-container" style={{ gridTemplateColumns: '1fr' }}>
        <section className="request-section">
          <div className="section-title">
            <AlertTriangle size={20} color="var(--primary)" />
            <h2>General Requests & Issues</h2>
          </div>
          <div className="card">
            <div className="table-responsive">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Type</th>
                    <th>Item / Description</th>
                    <th>Student Name</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {requests.map(req => (
                    <tr key={req.id}>
                      <td>
                        <span className={`badge ${req.type === 'Issue' ? 'badge-danger' : 'badge-info'}`}>
                          {req.type || 'Equipment'}
                        </span>
                      </td>
                      <td>{req.itemOrLab} {req.quantity > 1 ? `(x${req.quantity})` : ''}</td>
                      <td>{req.studentName}</td>
                      <td>{req.date}</td>
                      <td>
                        <span className={`status-badge ${(req.status || 'Pending').toLowerCase()}`}>
                          {req.status}
                        </span>
                      </td>
                      <td className="actions-cell">
                        {req.status === 'Pending' && (
                          <>
                            <button className="action-icon-btn approve" onClick={() => handleAction(req.id, 'Approved')}>
                              <CheckCircle size={18} />
                            </button>
                            <button className="action-icon-btn reject" onClick={() => handleAction(req.id, 'Rejected')}>
                              <XCircle size={18} />
                            </button>
                          </>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="request-section" style={{ marginTop: '3rem' }}>
          <div className="section-title">
            <Calendar size={20} color="var(--secondary)" />
            <h2>Lab Booking Requests</h2>
          </div>
          <div className="card">
            <div className="table-responsive">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Lab Name</th>
                    <th>Student Name</th>
                    <th>Date / Time</th>
                    <th>Purpose / Reason</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {bookingRequests.map(req => (
                    <tr key={req.id}>
                      <td><strong>{req.itemOrLab}</strong></td>
                      <td>{req.studentName}</td>
                      <td>{req.date} <br/><small>{req.timeSlot}</small></td>
                      <td><div style={{maxWidth: '200px', fontSize: '0.85rem', color: 'var(--text-muted)'}}>{req.reason || 'No purpose provided'}</div></td>
                      <td>
                        <span className={`status-badge ${(req.status || 'Pending').toLowerCase()}`}>
                          {req.status}
                        </span>
                      </td>
                      <td className="actions-cell">
                        {req.status === 'Pending' && (
                          <>
                            <button className="action-icon-btn approve" title="Approve" onClick={() => handleBookingAction(req.id, 'Approved')}>
                              <CheckCircle size={18} />
                            </button>
                            <button className="action-icon-btn reject" title="Reject" onClick={() => handleBookingAction(req.id, 'Rejected')}>
                              <XCircle size={18} />
                            </button>
                          </>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AdminRequests;

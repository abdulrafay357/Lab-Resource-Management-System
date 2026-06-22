import { useState, useEffect, useCallback } from 'react';
import { Calendar as CalendarIcon, Clock, Send, MapPin } from 'lucide-react';
import { INITIAL_LABS } from '../data/dummyData';
import { useAuth } from '../context/AuthContext';
import { requestService } from '../services/api';
import '../styles/Common.css';
import '../styles/Booking.css';

const Booking = () => {
  const { user } = useAuth();
  const [labBookings, setLabBookings] = useState([]);
  const [selectedLab, setSelectedLab] = useState(null);
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    reason: ''
  });

  const today = new Date().toISOString().split('T')[0];

  const fetchBookings = useCallback(async () => {
    if (!user?.name) return;
    try {
      const response = await requestService.getAll();
      setLabBookings(response.data.filter(r => r.studentName === user.name && r.type === 'Lab'));
    } catch (error) {
      console.error('Fetch bookings failed', error);
    }
  }, [user]);

  useEffect(() => {
    const loadBookings = async () => {
      await fetchBookings();
    };

    void loadBookings();
  }, [fetchBookings]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedLab) {
      alert('Please select a lab first!');
      return;
    }

    try {
      await requestService.create({
        studentName: user?.name || 'Unknown',
        studentId: `STU${user?.id || '001'}`,
        itemOrLab: selectedLab.name,
        date: formData.date,
        timeSlot: formData.time,
        reason: formData.reason,
        status: 'Pending',
        type: 'Lab'
      });

      fetchBookings();
      setFormData({ date: '', time: '', reason: '' });
      setSelectedLab(null);
      alert('Lab booking request submitted to Admin!');
    } catch (error) {
      console.error('Booking failed', error);
    }
  };

  return (
    <div className="page-container">
      <header className="page-header">
        <h1>Lab Booking</h1>
        <p>Schedule lab space and equipment for your research projects.</p>
      </header>

      <div className="booking-grid">
        <div className="booking-form-section">
          <div className="card glass">
            <div className="card-header">
              <h2>Request Lab Space</h2>
            </div>
            
            <div className="lab-selector-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
              {INITIAL_LABS.map(lab => (
                <div 
                  key={lab.id} 
                  className={`lab-mini-card ${selectedLab?.id === lab.id ? 'active' : ''}`}
                  onClick={() => setSelectedLab(lab)}
                  style={{
                    padding: '1rem',
                    borderRadius: '12px',
                    border: '1px solid var(--border)',
                    cursor: 'pointer',
                    background: selectedLab?.id === lab.id ? 'rgba(99, 102, 241, 0.1)' : 'transparent',
                    borderColor: selectedLab?.id === lab.id ? 'var(--primary)' : 'var(--border)'
                  }}
                >
                  <MapPin size={16} color={selectedLab?.id === lab.id ? 'var(--primary)' : 'var(--text-muted)'} />
                  <div style={{ fontSize: '0.9rem', fontWeight: '600', marginTop: '0.5rem' }}>{lab.name}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>Room {lab.room}</div>
                </div>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="booking-form">
              <div className="form-group">
                <label>Booking Date</label>
                <div className="input-wrapper">
                  <CalendarIcon className="input-icon" size={18} />
                  <input 
                    type="date" 
                    min={today}
                    value={formData.date}
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                    required 
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Time Slot</label>
                <div className="input-wrapper">
                  <Clock className="input-icon" size={18} />
                  <select 
                    value={formData.time} 
                    onChange={(e) => setFormData({...formData, time: e.target.value})}
                    required
                  >
                    <option value="">Select a time...</option>
                    <option value="09:00 AM - 11:00 AM">09:00 AM - 11:00 AM</option>
                    <option value="11:00 AM - 01:00 PM">11:00 AM - 01:00 PM</option>
                    <option value="02:00 PM - 04:00 PM">02:00 PM - 04:00 PM</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Purpose of Booking</label>
                <textarea 
                  placeholder="Describe your project or reason for booking..."
                  value={formData.reason}
                  onChange={(e) => setFormData({...formData, reason: e.target.value})}
                  required
                ></textarea>
              </div>

              <button type="submit" className="btn-primary w-full" disabled={!selectedLab}>
                <Send size={18} />
                <span>Submit Lab Request</span>
              </button>
            </form>
          </div>
        </div>

        <div className="booking-status-section">
          <div className="card glass">
            <div className="card-header">
              <h2>My Lab Requests</h2>
            </div>
            <div className="requests-list">
              {labBookings.length > 0 ? labBookings.map(req => (
                <div key={req.id} className="request-item card">
                  <div className="request-info">
                    <span className="request-item-name">{req.itemOrLab}</span>
                    <span className="request-date">
                      <CalendarIcon size={14} /> {req.date} ({req.timeSlot})
                    </span>
                  </div>
                  <span className={`status-badge ${req.status.toLowerCase()}`}>
                    {req.status}
                  </span>
                </div>
              )) : (
                <p style={{textAlign: 'center', color: 'var(--text-muted)', padding: '2rem'}}>No lab bookings yet.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;

import { useState, useEffect } from 'react';
import { Send, MessageSquare, Clock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import '../styles/Common.css';

const StudentMessages = () => {
  const { user } = useAuth();
  const [message, setMessage] = useState('');
  const [subject, setSubject] = useState('');
  const [myMessages, setMyMessages] = useState([]);

  useEffect(() => {
    const loadMyMessages = async () => {
      const saved = typeof window !== 'undefined' ? localStorage.getItem('lab_messages') : null;
      if (saved && user?.name) {
        try {
          const all = JSON.parse(saved);
          if (Array.isArray(all)) {
            setMyMessages(all.filter(m => m.from === user.name).reverse());
          }
        } catch (e) {
          console.error('Failed to parse messages', e);
        }
      } else {
        setMyMessages([]);
      }
    };

    void loadMyMessages();
  }, [user?.name]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!message || !subject) return;

    const allMessages = JSON.parse(localStorage.getItem('lab_messages') || '[]');
    const newMessage = {
      id: Date.now(),
      from: user.name,
      studentId: `STU${user.id || '001'}`,
      subject: subject,
      content: message,
      date: new Date().toLocaleDateString(),
      time: new Date().toLocaleTimeString(),
      status: 'Sent'
    };

    localStorage.setItem('lab_messages', JSON.stringify([...allMessages, newMessage]));
    
    // Add Notification for Admin
    const notifs = JSON.parse(localStorage.getItem('lab_notifications') || '[]');
    const newNotif = {
      to: 'Admin',
      title: 'New Message Received',
      message: `${user.name} sent a message: ${subject}`,
      time: new Date().toLocaleTimeString(),
      id: Date.now()
    };
    localStorage.setItem('lab_notifications', JSON.stringify([...notifs, newNotif]));

    setMyMessages([newMessage, ...myMessages]);
    setMessage('');
    setSubject('');
    alert('Message sent to Admin successfully!');
  };

  return (
    <div className="page-container">
      <header className="page-header">
        <div className="header-left">
          <h1>Contact Admin</h1>
          <p>Send a message or report an issue directly to the laboratory administrator.</p>
        </div>
      </header>

      <div className="grid-container" style={{ gridTemplateColumns: '1.2fr 1fr' }}>
        <div className="message-form-section">
          <div className="card glass">
            <h2 style={{marginBottom: '1.5rem'}}>New Message</h2>
            <form onSubmit={handleSubmit} className="modal-form">
              <div className="form-group">
                <label>Subject</label>
                <input 
                  type="text" 
                  placeholder="e.g., Broken equipment, Lab access issue..." 
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  required 
                />
              </div>
              <div className="form-group">
                <label>Message Content</label>
                <textarea 
                  placeholder="Describe your issue or request in detail..."
                  style={{ minHeight: '150px' }}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                ></textarea>
              </div>
              <button type="submit" className="btn-primary w-full" style={{marginTop: '1rem'}}>
                <Send size={18} />
                <span>Send to Admin</span>
              </button>
            </form>
          </div>
        </div>

        <div className="message-history-section">
          <div className="card glass">
            <h2 style={{marginBottom: '1.5rem'}}>Message History</h2>
            <div className="message-list" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {myMessages.length > 0 ? myMessages.map(m => (
                <div key={m.id} className="card" style={{ padding: '1rem', background: 'rgba(255,255,255,0.03)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <span style={{fontWeight: '700', color: 'var(--primary)'}}>{m.subject}</span>
                    <span style={{fontSize: '0.75rem', color: 'var(--text-dim)'}}>{m.date}</span>
                  </div>
                  <p style={{fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '0.8rem'}}>{m.content}</p>
                  <div style={{display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.75rem', color: 'var(--text-dim)'}}>
                    <Clock size={12} /> {m.time}
                  </div>
                </div>
              )) : (
                <div style={{textAlign: 'center', padding: '2rem', color: 'var(--text-dim)'}}>
                  <MessageSquare size={40} style={{marginBottom: '1rem', opacity: 0.5}} />
                  <p>No messages sent yet.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentMessages;

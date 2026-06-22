import { useState } from 'react';
import { Trash2, Mail } from 'lucide-react';
import '../styles/Common.css';

const AdminMessages = () => {
  const [messages, setMessages] = useState(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem('lab_messages') : null;
    return saved ? JSON.parse(saved).reverse() : [];
  });

  const deleteMessage = (id) => {
    if (window.confirm('Delete this message?')) {
      const updated = messages.filter(m => m.id !== id);
      setMessages(updated);
      localStorage.setItem('lab_messages', JSON.stringify(updated.reverse()));
    }
  };

  return (
    <div className="page-container">
      <header className="page-header">
        <div className="header-left">
          <h1>Message Center</h1>
          <p>Review and respond to messages and issue reports from students.</p>
        </div>
      </header>

      <div className="card">
        <div className="table-responsive">
          <table className="custom-table">
            <thead>
              <tr>
                <th>From Student</th>
                <th>Subject</th>
                <th>Message Content</th>
                <th>Date / Time</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {messages.length > 0 ? messages.map((m) => (
                <tr key={m.id}>
                  <td>
                    <div style={{display: 'flex', alignItems: 'center', gap: '0.75rem'}}>
                      <div style={{width: '32px', height: '32px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: '700'}}>
                        {m.from.charAt(0)}
                      </div>
                      <div>
                        <div style={{fontWeight: '600'}}>{m.from}</div>
                        <div style={{fontSize: '0.7rem', color: 'var(--text-dim)'}}>{m.studentId}</div>
                      </div>
                    </div>
                  </td>
                  <td><strong>{m.subject}</strong></td>
                  <td>
                    <div style={{maxWidth: '300px', fontSize: '0.9rem', color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap'}} title={m.content}>
                      {m.content}
                    </div>
                  </td>
                  <td>
                    <div style={{fontSize: '0.85rem'}}>{m.date}</div>
                    <div style={{fontSize: '0.75rem', color: 'var(--text-dim)'}}>{m.time}</div>
                  </td>
                  <td>
                    <button className="action-icon-btn delete" onClick={() => deleteMessage(m.id)}>
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="5" style={{textAlign: 'center', padding: '3rem', color: 'var(--text-dim)'}}>
                    <Mail size={48} style={{opacity: 0.2, marginBottom: '1rem'}} />
                    <div>No messages received yet.</div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminMessages;

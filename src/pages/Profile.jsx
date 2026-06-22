import { User, Mail, Shield, Save } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import '../styles/Common.css';
import '../styles/Profile.css';

const Profile = () => {
  const { user } = useAuth();

  return (
    <div className="page-container">
      <header className="page-header">
        <h1>My Profile</h1>
        <p>Manage your account settings and preferences.</p>
      </header>

      <div className="profile-grid">
        <div className="profile-info-section">
          <div className="card profile-card">
            <div className="profile-header-bg"></div>
            <div className="profile-content">
              <div className="profile-avatar">
                <User size={64} />
              </div>
              <h3>{user?.name}</h3>
              <p>{user?.role}</p>
              
              <div className="profile-details-list">
                <div className="detail-item">
                  <Mail size={18} />
                  <span>{user?.email}</span>
                </div>
                <div className="detail-item">
                  <Shield size={18} />
                  <span>Access: {user?.role} Level</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="profile-settings-section">
          <div className="card">
            <div className="card-header">
              <h2>Account Settings</h2>
            </div>
            <form className="settings-form" onSubmit={(e) => e.preventDefault()}>
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name</label>
                  <input type="text" defaultValue={user?.name} />
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input type="email" defaultValue={user?.email} readOnly />
                </div>
              </div>

              <hr className="divider" />

              <div className="card-header-inner">
                <h3>Change Password</h3>
              </div>
              
              <div className="form-group">
                <label>Current Password</label>
                <input type="password" placeholder="••••••••" />
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label>New Password</label>
                  <input type="password" placeholder="••••••••" />
                </div>
                <div className="form-group">
                  <label>Confirm New Password</label>
                  <input type="password" placeholder="••••••••" />
                </div>
              </div>

              <div className="form-actions">
                <button type="submit" className="btn-primary">
                  <Save size={18} />
                  <span>Save Changes</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;

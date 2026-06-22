import { useState } from 'react';
import { UserPlus, Shield, Trash2 } from 'lucide-react';
import { USERS } from '../data/dummyData';
import '../styles/Common.css';

const UserManagement = () => {
  const [users] = useState(USERS);

  return (
    <div className="page-container">
      <header className="page-header">
        <div className="header-left">
          <h1>User Management</h1>
          <p>Manage system users, roles, and permissions.</p>
        </div>
        <button className="btn-primary">
          <UserPlus size={18} />
          <span>Add New User</span>
        </button>
      </header>

      <div className="card">
        <div className="table-responsive">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>
                    <div className="item-name">{user.name}</div>
                  </td>
                  <td>{user.email}</td>
                  <td>
                    <span className={`status-badge ${user.role.toLowerCase().replace(' ', '-')}`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="actions-cell">
                    <button className="action-icon-btn edit">
                      <Shield size={16} />
                    </button>
                    <button className="action-icon-btn delete">
                      <Trash2 size={16} />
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

export default UserManagement;

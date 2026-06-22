import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Package, 
  CheckCircle, 
  AlertCircle,
  PlusCircle,
  ClipboardList,
  CalendarCheck
} from 'lucide-react';
import { INITIAL_LABS } from '../data/dummyData';
import { useAuth } from '../context/AuthContext';
import { equipmentService, requestService } from '../services/api';
import '../styles/Dashboard.css';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const isAdmin = user?.role === 'Admin';
  
  const [equipment, setEquipment] = useState([]);
  const [requests, setRequests] = useState([]);
  const [labBookings, setLabBookings] = useState([]);

  const fetchData = async () => {
    try {
      const [eqRes, reqRes] = await Promise.all([
        equipmentService.getAll(),
        requestService.getAll()
      ]);
      setEquipment(eqRes.data);
      const allRequests = reqRes.data;
      setRequests(allRequests.filter(r => r.type === 'Equipment'));
      setLabBookings(allRequests.filter(r => r.type === 'Lab'));
    } catch (error) {
      console.error('Dashboard fetch failed', error);
    }
  };

  useEffect(() => {
    const loadDashboard = async () => {
      await fetchData();
    };

    void loadDashboard();
  }, []);

  // Combine all pending counts
  const pendingRequestsCount = (Array.isArray(requests) ? requests.filter(r => r.status === 'Pending').length : 0) + 
                           (Array.isArray(labBookings) ? labBookings.filter(b => b.status === 'Pending').length : 0);
  
  const totalEquipmentCount = Array.isArray(equipment) ? equipment.reduce((acc, item) => acc + (item.quantity || 0), 0) : 0;

  // Combine and sort all recent activity
  const combinedActivity = [
    ...(Array.isArray(requests) ? requests.map(r => ({ ...r, displayType: r.type || 'Equipment', displayName: r.studentName || 'Unknown', item: r.itemOrLab })) : []),
    ...(Array.isArray(labBookings) ? labBookings.map(b => ({ ...b, displayType: 'Lab', displayName: b.studentName || 'Unknown', item: b.itemOrLab })) : [])
  ].sort((a, b) => (b.id || 0) - (a.id || 0));

  const stats = [
    { label: 'Total Labs', value: INITIAL_LABS.length, icon: Package, color: '#3b82f6', trend: 'Active' },
    { label: 'Total Equipment', value: totalEquipmentCount, icon: CheckCircle, color: '#10b981', trend: 'In Stock' },
    { label: 'Pending Requests', value: pendingRequestsCount, icon: AlertCircle, color: '#ef4444', trend: 'Requires Review' },
  ];

  return (
    <div className="dashboard-container">
      <header className="page-header">
        <h1>{isAdmin ? 'Admin Management Hub' : 'Student Dashboard'}</h1>
        <p>Welcome back, {user?.name}. Here is your {isAdmin ? 'system overview' : 'lab portal'}.</p>
      </header>

      {isAdmin && (
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="stat-card">
              <div className="stat-icon" style={{ backgroundColor: `${stat.color}15`, color: stat.color }}>
                <stat.icon size={24} />
              </div>
              <div className="stat-details">
                <span className="stat-label">{stat.label}</span>
                <span className="stat-value">{stat.value}</span>
                <span className="stat-trend">{stat.trend}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="dashboard-content">
        <div className="recent-requests">
          <div className="section-header-inline">
            <h2>{isAdmin ? 'Latest System Activity' : 'My Recent Activity'}</h2>
            <button className="view-all" onClick={() => navigate(isAdmin ? '/requests' : '/booking')}>View All</button>
          </div>
          <div className="table-responsive">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>{isAdmin ? 'Student / User' : 'Reference'}</th>
                  <th>Type</th>
                  <th>Item / Lab</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {(isAdmin ? combinedActivity : combinedActivity.filter(r => (r.student === user?.name || r.studentName === user?.name)))
                  .slice(0, 8).map((req, idx) => (
                  <tr key={idx}>
                    <td>{isAdmin ? req.displayName : `#${(req.id || 0).toString().slice(-4)}`}</td>
                    <td>
                      <span className={`badge ${req.displayType === 'Lab' ? 'badge-info' : 'badge-primary'}`} style={{fontSize: '0.7rem'}}>
                        {req.displayType}
                      </span>
                    </td>
                    <td>{req.item} {req.quantity ? `(x${req.quantity})` : ''}</td>
                    <td>
                      <span className={`status-badge ${(req.status || 'Pending').toLowerCase()}`}>
                        {req.status || 'Pending'}
                      </span>
                    </td>
                  </tr>
                ))}
                {combinedActivity.length === 0 && (
                  <tr>
                    <td colSpan="4" style={{textAlign: 'center', padding: '2rem'}}>No activity found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="quick-actions">
          <h2>Quick Actions</h2>
          <div className="actions-grid">
            {isAdmin ? (
              <>
                <button className="action-btn" onClick={() => navigate('/equipment')}>
                  <PlusCircle size={18}/> Add Equipment
                </button>
                <button className="action-btn" onClick={() => navigate('/requests')}>
                  <ClipboardList size={18}/> Review Requests
                </button>
              </>
            ) : (
              <>
                <button className="action-btn" onClick={() => navigate('/equipment')}>
                  <Package size={18}/> View Equipment
                </button>
                <button className="action-btn" onClick={() => navigate('/booking')}>
                  <CalendarCheck size={18}/> Book Lab
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

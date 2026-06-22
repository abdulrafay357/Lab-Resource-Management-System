import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Beaker, 
  Calendar, 
  Wrench, 
  Users, 
  LogOut, 
  Menu, 
  X,
  Package,
  AlertTriangle,
  Bell,
  Trash2
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import '../../styles/Layout.css';

const Layout = ({ children }) => {
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [notifications, setNotifications] = useState([]);
  const [showNotif, setShowNotif] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const loadNotifs = () => {
      const all = JSON.parse(localStorage.getItem('lab_notifications') || '[]');
      const filtered = user?.role === 'Admin' 
        ? all.filter(n => n.to === 'Admin') 
        : all.filter(n => n.to === user?.name);
      setNotifications(filtered.reverse());
    };
    loadNotifs();
    const interval = setInterval(loadNotifs, 3000);
    return () => clearInterval(interval);
  }, [user]);

  const clearNotifs = () => {
    const all = JSON.parse(localStorage.getItem('lab_notifications') || '[]');
    const kept = user?.role === 'Admin' 
      ? all.filter(n => n.to !== 'Admin') 
      : all.filter(n => n.to !== user?.name);
    localStorage.setItem('lab_notifications', JSON.stringify(kept));
    setNotifications([]);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard, roles: ['Admin', 'Student'] },
    { name: 'Equipment', path: '/equipment', icon: Package, roles: ['Admin', 'Student'] },
    { name: 'Lab Booking', path: '/booking', icon: Calendar, roles: ['Student'] },
    { name: 'Requests Center', path: '/requests', icon: AlertTriangle, roles: ['Admin'] },
    { name: 'Maintenance', path: '/maintenance', icon: Wrench, roles: ['Admin'] },
    { name: 'User Management', path: '/users', icon: Users, roles: ['Admin'] },
  ];

  const filteredNavItems = navItems.filter(item => item.roles.includes(user?.role));

  return (
    <div className="app-container">
      <nav className="navbar glass">
        <div className="navbar-left">
          <button className="menu-toggle" onClick={() => setSidebarOpen(!isSidebarOpen)}>
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <Link to="/dashboard" className="navbar-brand">
            <Beaker className="brand-icon" />
            <span>LabResource</span>
          </Link>
        </div>
        <div className="navbar-right">
          <div className="notifications-wrapper" style={{ position: 'relative', marginRight: '1.5rem' }}>
            <button className="notif-btn" onClick={() => setShowNotif(!showNotif)} style={{ background: 'none', color: 'var(--text-main)', position: 'relative' }}>
              <Bell size={22} />
              {notifications.length > 0 && (
                <span style={{ position: 'absolute', top: '-5px', right: '-5px', background: 'var(--accent)', color: 'white', borderRadius: '50%', width: '18px', height: '18px', fontSize: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid var(--bg-main)' }}>
                  {notifications.length}
                </span>
              )}
            </button>
            
            {showNotif && (
              <div className="notif-dropdown glass" style={{ position: 'absolute', top: '100%', right: 0, width: '300px', maxHeight: '400px', overflowY: 'auto', zIndex: 1000, marginTop: '1rem', padding: '1rem', borderRadius: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem' }}>
                  <span style={{fontWeight: '700'}}>Notifications</span>
                  <button onClick={clearNotifs} style={{background: 'none', color: 'var(--accent)', fontSize: '0.8rem'}}><Trash2 size={14}/></button>
                </div>
                {notifications.length > 0 ? notifications.map((n, i) => (
                  <div key={i} style={{ padding: '0.8rem', borderRadius: '0.5rem', background: 'rgba(255,255,255,0.03)', marginBottom: '0.5rem', fontSize: '0.85rem' }}>
                    <div style={{fontWeight: '600', color: 'var(--primary)'}}>{n.title}</div>
                    <div style={{color: 'var(--text-muted)', marginTop: '0.2rem'}}>{n.message}</div>
                    <div style={{fontSize: '0.7rem', color: 'var(--text-dim)', marginTop: '0.4rem'}}>{n.time}</div>
                  </div>
                )) : (
                  <div style={{textAlign: 'center', padding: '1rem', color: 'var(--text-dim)'}}>No new notifications</div>
                )}
              </div>
            )}
          </div>

          <div className="user-info">
            <span className="user-name">{user?.name}</span>
            <span className="user-role">{user?.role}</span>
          </div>
          <button onClick={handleLogout} className="logout-btn">
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </nav>

      <div className="main-wrapper">
        <aside className={`sidebar ${isSidebarOpen ? 'open' : 'closed'}`}>
          <ul className="nav-list">
            {filteredNavItems.map((item) => (
              <li key={item.path}>
                <Link 
                  to={item.path} 
                  className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
                >
                  <item.icon size={20} />
                  <span>{item.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </aside>

        <main className="content">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;

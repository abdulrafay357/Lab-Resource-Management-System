import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Beaker, Mail, Lock, User, ShieldCheck, ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import '../styles/Login.css';

const Login = () => {
  const [step, setStep] = useState('role'); // 'role' or 'form'
  const [selectedRole, setSelectedRole] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleRoleSelect = (role) => {
    setSelectedRole(role);
    if (role === 'Student') {
      setEmail('student@lab.edu');
      setPassword('student123');
    } else {
      setEmail('');
      setPassword('');
    }
    setStep('form');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const success = await login(email, password, selectedRole);
    if (success) {
      navigate('/dashboard');
    } else {
      setError('Invalid email or password. Please check your credentials.');
    }
  };

  return (
    <div className="login-page">
      <div className="login-card glass">
        <div className="login-header">
          <Link to="/" className="login-logo">
            <Beaker size={32} className="brand-icon" />
            <span>LabResource</span>
          </Link>
          
          {step === 'role' ? (
            <>
              <h2>Welcome Portal</h2>
              <p>Choose your access level</p>
            </>
          ) : (
            <>
              <button className="back-btn" onClick={() => setStep('role')}>
                <ArrowLeft size={18} />
              </button>
              <h2>{selectedRole} Access</h2>
              <p>Sign in to your account</p>
            </>
          )}
        </div>

        {step === 'role' ? (
          <div className="role-selection">
            <button className="role-card glass-bright" onClick={() => handleRoleSelect('Admin')}>
              <ShieldCheck size={40} />
              <span>Admin Login</span>
            </button>
            <button className="role-card glass-bright" onClick={() => handleRoleSelect('Student')}>
              <User size={40} />
              <span>Student Login</span>
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="login-form">
            {error && <div className="error-message">{error}</div>}
            <div className="form-group">
              <label>Email Address</label>
              <div className="input-wrapper">
                <Mail className="input-icon" size={18} />
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required 
                />
              </div>
            </div>

            <div className="form-group">
              <label>Password</label>
              <div className="input-wrapper">
                <Lock className="input-icon" size={18} />
                <input 
                  type="password" 
                  placeholder="••••••••" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required 
                />
              </div>
            </div>

            <button type="submit" className="login-submit">Login</button>
          </form>
        )}

        <div className="login-footer">
          <p>Lab Management Portal v2.0</p>
        </div>
      </div>
    </div>
  );
};

export default Login;

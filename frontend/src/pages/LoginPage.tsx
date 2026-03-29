import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { loginNurse, registerNurse } from '../services/api';

const LoginPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isLogin) {
        const data = await loginNurse({ email, password });
        login(data);
      } else {
        const data = await registerNurse({ name, email, password });
        login(data);
      }
      navigate('/app');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Authentication failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ 
      minHeight: '100vh',   
      display: 'flex', 
      flexDirection: 'column', 
      justifyContent: 'center', 
      alignItems: 'center', 
      backgroundImage: `url('/login-bg.png')`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      color: '#f8fafc',
      fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
      position: 'relative',
    }}>
      {/* Dark overlay to pull the glass panel forward */}
      <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(15, 23, 42, 0.7)', zIndex: 0 }}></div>

      <div className="glass-panel" style={{ 
        position: 'relative',
        zIndex: 1,
        width: '100%', 
        maxWidth: '420px', 
        padding: '3rem 2.5rem', 
        display: 'flex', 
        flexDirection: 'column', 
        gap: '2rem',
        borderRadius: '1.5rem',
        border: '1px solid rgba(255, 255, 255, 0.12)',
        backgroundColor: 'rgba(15, 23, 42, 0.55)',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.6)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
      }}>
        <div style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '1.85rem', fontWeight: 700, marginBottom: '0.5rem', color: '#f8fafc', letterSpacing: '-0.025em' }}>
            RenalTrack OS
          </h2>
          <p style={{ color: '#94a3b8', fontSize: '0.95rem' }}>
            {isLogin ? 'Sign in to access your dashboard' : 'Register a new clinical staff account'}
          </p>
        </div>

        {error && (
          <div style={{ padding: '0.75rem', backgroundColor: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.2)', color: '#fca5a5', borderRadius: '6px', fontSize: '0.875rem' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {!isLogin && (
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" className="form-control" value={name} onChange={e => setName(e.target.value)} required />
            </div>
          )}
          
          <div className="form-group">
            <label>Email Address</label>
            <input type="email" className="form-control" value={email} onChange={e => setEmail(e.target.value)} required />
          </div>
          
          <div className="form-group">
            <label>Password</label>
            <input type="password" className="form-control" value={password} onChange={e => setPassword(e.target.value)} required />
          </div>

          <button type="submit" className="btn" style={{ 
            width: '100%', 
            padding: '0.85rem', 
            marginTop: '1rem', 
            fontWeight: 600, 
            fontSize: '1rem',
            borderRadius: '0.75rem',
            background: '#38bdf8',
            color: '#0f172a',
            border: 'none',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
          }} disabled={loading}>
            {loading ? 'Authenticating...' : (isLogin ? 'Sign In' : 'Create Account')}
          </button>
        </form>

        <div style={{ textAlign: 'center', fontSize: '0.9rem', color: '#94a3b8', marginTop: '0.5rem' }}>
          {isLogin ? "Don't have an account? " : "Already registered? "}
          <span 
            onClick={() => setIsLogin(!isLogin)} 
            style={{ color: '#38bdf8', cursor: 'pointer', fontWeight: 500 }}
          >
            {isLogin ? 'Register' : 'Sign In'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;

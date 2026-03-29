import { useState, useEffect } from 'react';
import { fetchSchedule } from '../services/api';
import type { ScheduleItem } from '../services/api';
import Dashboard from '../components/Dashboard';
import AddPatientModal from '../components/AddPatientModal';
import CalendarView from '../components/CalendarView';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

function DashboardContainer() {
  const [schedule, setSchedule] = useState<ScheduleItem[]>([]);
  const [viewMode, setViewMode] = useState<'list' | 'calendar'>('list');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showAddPatientModal, setShowAddPatientModal] = useState(false);
  const { nurse, logout } = useAuth();
  const navigate = useNavigate();

  const loadData = async () => {
    try {
      setLoading(true);
      const data = await fetchSchedule();
      setSchedule(data);
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Failed to load schedule');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="app-container">
      <header className="header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <h1>Dialysis Tracking</h1>
          {nurse && (
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.75rem', 
              marginLeft: '1.5rem', 
              padding: '0.4rem 1rem', 
              backgroundColor: 'rgba(56, 189, 248, 0.1)', 
              border: '1px solid rgba(56, 189, 248, 0.2)', 
              borderRadius: '99px',
              animation: 'fadeIn 0.5s ease-out'
            }}>
              <div style={{ 
                width: '8px', 
                height: '8px', 
                backgroundColor: '#10b981', 
                borderRadius: '50%', 
                boxShadow: '0 0 8px #10b981' 
              }}></div>
              <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#f8fafc' }}>
                Nurse: {nurse.name}
              </span>
            </div>
          )}
        </div>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: '0.25rem', backgroundColor: 'rgba(255,255,255,0.05)', padding: '0.25rem', borderRadius: '8px' }}>
            <button 
              className={`btn ${viewMode === 'list' ? '' : 'btn-secondary'}`}
              style={{ padding: '0.5rem 1rem', border: 'none', boxShadow: 'none' }}
              onClick={() => setViewMode('list')}
            >
              List View
            </button>
            <button 
              className={`btn ${viewMode === 'calendar' ? '' : 'btn-secondary'}`}
              style={{ padding: '0.5rem 1rem', border: 'none', boxShadow: 'none' }}
              onClick={() => setViewMode('calendar')}
            >
              Calendar
            </button>
          </div>
          <button className="btn btn-secondary flex items-center gap-2" onClick={() => setShowAddPatientModal(true)}>
            <span>+ Add Patient</span>
          </button>
          <button className="btn flex items-center gap-2" onClick={loadData}>
            <span>Refresh Data</span>
          </button>
          <button className="btn btn-secondary flex items-center gap-2" onClick={() => { logout(); navigate('/login'); }}>
            <span>Logout</span>
          </button>
        </div>
      </header>
      
      {error && (
        <div style={{ padding: '1rem', background: 'var(--anomaly-bg)', color: 'var(--anomaly-warning)', borderRadius: '6px', marginBottom: '1rem', fontWeight: 500 }}>
          Error: Backend not running
        </div>
      )}
      
      {loading ? (
        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
          <div className="spinner"></div>
          Loading...
        </div>
      ) : viewMode === 'calendar' ? (
        <CalendarView />
      ) : (
        <Dashboard schedule={schedule} onRefresh={loadData} />
      )}

      {showAddPatientModal && (
        <AddPatientModal 
          onClose={() => setShowAddPatientModal(false)}
          onSuccess={() => {
            setShowAddPatientModal(false);
            loadData();
          }}
        />
      )}
    </div>
  );
}

export default DashboardContainer;

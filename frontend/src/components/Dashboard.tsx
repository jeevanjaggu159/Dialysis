import React, { useState, useMemo } from 'react';
import type { ScheduleItem } from '../services/api';
import IntakeModal from './IntakeModal';
import TrendsModal from './TrendsModal';
import type { IPatient } from '../services/api';

interface Props {
  schedule: ScheduleItem[];
  onRefresh: () => void;
}

const Dashboard: React.FC<Props> = ({ schedule, onRefresh }) => {
  const [showAnomaliesOnly, setShowAnomaliesOnly] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState<ScheduleItem | null>(null);
  const [viewTrendsPatient, setViewTrendsPatient] = useState<IPatient | null>(null);

  const filteredSchedule = useMemo(() => {
    if (!showAnomaliesOnly) return schedule;
    return schedule.filter(item => item.session?.anomalies && item.session.anomalies.length > 0);
  }, [schedule, showAnomaliesOnly]);

  const MACHINES = ['M-01', 'M-02', 'M-03', 'M-04', 'M-05', 'M-06', 'M-07', 'M-08'];

  const machineStatus = useMemo(() => {
    return MACHINES.map(mId => {
      const activeSession = schedule.find(s => s.session?.status === 'in_progress' && s.session?.machineId === mId);
      return {
        id: mId,
        isBusy: !!activeSession,
        patientName: activeSession ? activeSession.patient.name : null
      };
    });
  }, [schedule]);

  const unassignedActive = useMemo(() => {
    return schedule.filter(s => s.session?.status === 'in_progress' && !s.session?.machineId);
  }, [schedule]);

  const waitingPatients = useMemo(() => {
    return schedule.filter(s => !s.session || s.session.status === 'not_started');
  }, [schedule]);

  return (
    <div className="glass-panel">
      {/* Machine Status Grid */}
      <div style={{ marginBottom: '2rem' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '1rem', marginTop: 0 }}>Active Machines Overview</h3>
        
        {unassignedActive.length > 0 && (
          <div style={{ padding: '0.75rem 1rem', backgroundColor: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.2)', color: '#fca5a5', borderRadius: '8px', marginBottom: '1rem', fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span>⚠️</span>
            <span><strong>Action Required:</strong> {unassignedActive.length} patient(s) ({unassignedActive.map(u => u.patient.name).join(', ')}) are "In Progress" but have no machine assigned! Click "Edit / Exit" below to assign a machine.</span>
          </div>
        )}

        {waitingPatients.length > 0 ? (
          <div style={{ padding: '0.75rem 1rem', backgroundColor: 'rgba(56, 189, 248, 0.1)', border: '1px solid rgba(56, 189, 248, 0.2)', color: '#bae6fd', borderRadius: '8px', marginBottom: '1.5rem', fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '1.1rem' }}>🕒</span>
            <span><strong>Up Next for Dialysis:</strong> {waitingPatients.map(w => w.patient.name).join(', ')} ({waitingPatients.length} waiting)</span>
          </div>
        ) : (
          <div style={{ padding: '0.75rem 1rem', backgroundColor: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.2)', color: '#6ee7b7', borderRadius: '8px', marginBottom: '1.5rem', fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '1.1rem' }}>🎉</span>
            <span><strong>All Clear:</strong> There are currently no patients waiting in the queue!</span>
          </div>
        )}

        <div style={{ display: 'flex', gap: '1rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
          {machineStatus.map(m => (
            <div 
              key={m.id} 
              style={{ 
                minWidth: '140px', 
                padding: '1rem', 
                borderRadius: '12px', 
                backgroundColor: m.isBusy ? 'rgba(245, 158, 11, 0.1)' : 'rgba(16, 185, 129, 0.1)', 
                border: `1px solid ${m.isBusy ? 'rgba(245, 158, 11, 0.2)' : 'rgba(16, 185, 129, 0.2)'}`,
                display: 'flex', 
                flexDirection: 'column',
                gap: '0.25rem'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 600, fontSize: '0.9rem', color: '#f8fafc' }}>{m.id}</span>
                <span style={{ 
                  width: '8px', 
                  height: '8px', 
                  borderRadius: '50%', 
                  backgroundColor: m.isBusy ? '#f59e0b' : '#10b981' 
                }}></span>
              </div>
              <div style={{ fontSize: '0.75rem', color: m.isBusy ? '#fbbf24' : '#34d399', fontWeight: 500 }}>
                {m.isBusy ? 'In Use' : 'Available'}
              </div>
              {m.isBusy && m.patientName && (
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.25rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {m.patientName}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="filters-bar">
        <label className="toggle-switch">
          <input 
            type="checkbox" 
            checked={showAnomaliesOnly} 
            onChange={(e) => setShowAnomaliesOnly(e.target.checked)} 
          />
          <div className="toggle-slider"></div>
          <span style={{ fontSize: '0.875rem', fontWeight: 500, color: showAnomaliesOnly ? 'var(--anomaly-warning)' : 'var(--text-secondary)' }}>
            Show Anomalies Only
          </span>
        </label>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>Patient Target</th>
              <th>Status</th>
              <th>Session Vitals</th>
              <th>Risk Level</th>
              <th>Anomalies</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredSchedule.length === 0 ? (
              <tr>
                <td colSpan={6} style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '2rem' }}>
                  No patients found for today.
                </td>
              </tr>
            ) : (
              filteredSchedule.map(({ patient, session }) => {
                const hasAnomalies = session?.anomalies && session.anomalies.length > 0;
                return (
                  <tr key={patient._id} className={hasAnomalies ? 'has-anomaly' : ''}>
                    <td>
                      <div style={{ fontWeight: 600 }}>{patient.name}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        Dry Wt: {patient.dryWeight} kg
                      </div>
                    </td>
                    <td>
                      <span className={`badge badge-${session?.status || 'not_started'}`}>
                        {(session?.status || 'not_started').replace('_', ' ')}
                      </span>
                    </td>
                    <td>
                      {session ? (
                        <div style={{ fontSize: '0.875rem' }}>
                          <div>Pre Wt: {session.preWeight || '--'} {session.postWeight ? `➔ Post: ${session.postWeight}` : ''}</div>
                          {session.vitals?.postBpSystolic ? (
                            <div>Post BP: {session.vitals.postBpSystolic}/{session.vitals.postBpDiastolic || '--'}</div>
                          ) : null}
                          {session.startTime ? (
                            <div style={{ color: 'var(--text-secondary)' }}>
                              Started: {new Date(session.startTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                              {session.machineId ? ` • Machine: ${session.machineId}` : ''}
                            </div>
                          ) : null}
                        </div>
                      ) : (
                         <span style={{ color: 'var(--text-secondary)' }}>--</span>
                      )}
                    </td>
                    <td>
                      {(!session || session.status === 'not_started') ? (
                        <span style={{ color: 'var(--text-secondary)' }}>--</span>
                      ) : (
                        (() => {
                          const count = session.anomalies?.length || 0;
                          if (count === 0) return <span className="badge badge-completed">🟢 Low Risk</span>;
                          if (count === 1) return <span className="badge badge-in_progress">🟡 Medium Risk</span>;
                          return <span className="badge badge-anomaly" style={{ margin: 0 }}>🔴 High Risk</span>;
                        })()
                      )}
                    </td>
                    <td>
                      {(!session || session.status === 'not_started') ? (
                        <span style={{ color: 'var(--text-secondary)' }}>--</span>
                      ) : hasAnomalies ? session.anomalies.map(a => (
                        <span key={a} className="badge badge-anomaly" title={a}>
                          {a.replace(/_/g, ' ')}
                        </span>
                      )) : <span style={{ color: 'var(--status-completed)', fontWeight: 500 }}>✔ Normal</span>}
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button 
                          className="btn btn-secondary" 
                          onClick={() => setSelectedPatient({ patient, session })}
                        >
                          {session ? 'Edit / Exit' : 'Start Session'}
                        </button>
                        <button 
                          className="btn btn-secondary" 
                          onClick={() => setViewTrendsPatient(patient)}
                          title="View patient history and trend graphs"
                        >
                          📈 Trends
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {selectedPatient && (
        <IntakeModal 
          scheduleItem={selectedPatient} 
          schedule={schedule}
          onClose={() => setSelectedPatient(null)} 
          onSuccess={() => {
            setSelectedPatient(null);
            onRefresh();
          }} 
        />
      )}

      {viewTrendsPatient && (
        <TrendsModal
          patient={viewTrendsPatient}
          onClose={() => setViewTrendsPatient(null)}
        />
      )}
    </div>
  );
};

export default Dashboard;

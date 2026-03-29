import React, { useEffect, useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { fetchPatientSessions } from '../services/api';
import type { IPatient, ISession } from '../services/api';

interface Props {
  patient: IPatient;
  onClose: () => void;
}

const TrendsModal: React.FC<Props> = ({ patient, onClose }) => {
  const [sessions, setSessions] = useState<ISession[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const data = await fetchPatientSessions(patient._id);
        // Filter to only sessions with at least a preWeight or preBpSystolic
        const validSessions = data.filter(s => s.preWeight || s.vitals?.preBpSystolic || s.postWeight);
        setSessions(validSessions);
      } catch (err: any) {
        setError(err.message || 'Failed to load trend data');
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [patient._id]);

  // Format data for Recharts
  const chartData = sessions.map((s, idx) => ({
    name: 'S' + (idx + 1),
    date: s.startTime ? new Date(s.startTime).toLocaleDateString() : 'Unknown',
    preWeight: s.preWeight,
    postWeight: s.postWeight,
    systolicBP: s.vitals?.preBpSystolic,
  }));

  // Custom Tooltip formatter for clean display
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '1rem', border: '1px solid var(--border-color)', borderRadius: '8px', color: 'var(--text-primary)' }}>
          <p style={{ margin: 0, fontWeight: 600 }}>{label}</p>
          <p style={{ margin: '0.25rem 0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{payload[0]?.payload.date}</p>
          {payload.map((entry: any) => (
            <p key={entry.name} style={{ margin: '0.25rem 0', color: entry.color, fontSize: '0.9rem' }}>
              {entry.name}: {entry.value}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" style={{ maxWidth: '800px', width: '95%', maxHeight: '90vh', overflowY: 'auto' }} onClick={e => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2>{patient.name}'s Historical Trends</h2>
          <button className="btn btn-secondary" onClick={onClose}>Close</button>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
            <div className="spinner"></div> Loading chart data...
          </div>
        ) : error ? (
          <div style={{ color: 'var(--anomaly-warning)', padding: '2rem', textAlign: 'center' }}>{error}</div>
        ) : sessions.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
            No recorded session data found for charting.
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {/* Weight Chart */}
            <div>
              <h3 style={{ fontSize: '1rem', marginBottom: '1rem', color: 'var(--text-secondary)' }}>Weight Trends (kg)</h3>
              <div style={{ height: '280px', width: '100%', backgroundColor: 'rgba(0,0,0,0.2)', borderRadius: '8px', padding: '1.5rem 1.5rem 1.5rem 0' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorPreWeight" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#38bdf8" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorPostWeight" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                    <XAxis dataKey="name" stroke="var(--text-secondary)" tick={{fontSize: 12}} tickLine={false} axisLine={false} />
                    <YAxis domain={['auto', 'auto']} stroke="var(--text-secondary)" tick={{fontSize: 12}} tickLine={false} axisLine={false} width={45} />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend wrapperStyle={{ paddingTop: '20px' }} />
                    <Area type="monotone" name="Pre-Weight" dataKey="preWeight" stroke="#38bdf8" fillOpacity={1} fill="url(#colorPreWeight)" activeDot={{ r: 6 }} strokeWidth={3} />
                    <Area type="monotone" name="Post-Weight" dataKey="postWeight" stroke="#10b981" fillOpacity={1} fill="url(#colorPostWeight)" strokeWidth={3} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* BP Chart */}
            <div>
              <h3 style={{ fontSize: '1rem', marginBottom: '1rem', color: 'var(--text-secondary)' }}>Systolic BP Trends (mmHg)</h3>
              <div style={{ height: '280px', width: '100%', backgroundColor: 'rgba(0,0,0,0.2)', borderRadius: '8px', padding: '1.5rem 1.5rem 1.5rem 0' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorSystolic" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                    <XAxis dataKey="name" stroke="var(--text-secondary)" tick={{fontSize: 12}} tickLine={false} axisLine={false} />
                    <YAxis domain={['auto', 'auto']} stroke="var(--text-secondary)" tick={{fontSize: 12}} tickLine={false} axisLine={false} width={45} />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend wrapperStyle={{ paddingTop: '20px' }} />
                    <Area type="monotone" name="Systolic BP" dataKey="systolicBP" stroke="#f43f5e" fillOpacity={1} fill="url(#colorSystolic)" strokeWidth={3} activeDot={{ r: 6 }} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* History Logs Table */}
            <div>
              <h3 style={{ fontSize: '1rem', marginBottom: '1rem', color: 'var(--text-secondary)' }}>Detailed Session Logs</h3>
              <div style={{ overflowX: 'auto', backgroundColor: 'rgba(0,0,0,0.2)', borderRadius: '8px', padding: '1rem' }}>
                <table className="data-table">
                  <thead>
                    <tr>
                      <th style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>Date & Time</th>
                      <th style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>Status</th>
                      <th style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>Weight (Pre ➔ Post)</th>
                      <th style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>BP (Pre ➔ Post)</th>
                      <th style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>Anomalies</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sessions.map((s, idx) => (
                      <tr key={s._id || idx}>
                        <td>
                          {s.startTime ? new Date(s.startTime).toLocaleDateString() : '--'}
                          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                            {s.startTime ? new Date(s.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}
                          </div>
                        </td>
                        <td>
                          <span className={`badge badge-${s.status || 'not_started'}`}>
                            {(s.status || 'not_started').replace('_', ' ')}
                          </span>
                        </td>
                        <td>{s.preWeight || '--'} ➔ {s.postWeight || '--'}</td>
                        <td>
                          {s.vitals?.preBpSystolic ? `${s.vitals.preBpSystolic}/${s.vitals.preBpDiastolic || '--'}` : '--'}
                          {' ➔ '}
                          {s.vitals?.postBpSystolic ? `${s.vitals.postBpSystolic}/${s.vitals.postBpDiastolic || '--'}` : '--'}
                        </td>
                        <td>
                          {s.anomalies && s.anomalies.length > 0
                            ? s.anomalies.map(a => <span key={a} className="badge badge-anomaly" style={{ margin: '2px' }}>{a.replace(/_/g, ' ')}</span>)
                            : <span style={{ color: 'var(--status-completed)' }}>✔ Normal</span>}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TrendsModal;

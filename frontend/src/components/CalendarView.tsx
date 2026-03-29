import React, { useEffect, useState } from 'react';
import { fetchAllSessions } from '../services/api';
import type { ISession } from '../services/api';

const START_HOUR = 6;
const END_HOUR = 18;
const HOUR_HEIGHT = 60; // px

const CalendarView: React.FC = () => {
  const [sessions, setSessions] = useState<ISession[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // A simple way to get the current week's dates (Sun - Sat)
  const [currentDate, setCurrentDate] = useState(new Date());
  
  const getWeekDates = (date: Date) => {
    const dates = [];
    const day = date.getDay();
    const diff = date.getDate() - day;
    for (let i = 0; i < 7; i++) {
        const d = new Date(date);
        d.setDate(diff + i);
        d.setHours(0,0,0,0);
        dates.push(d);
    }
    return dates;
  };

  const weekDates = getWeekDates(currentDate);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const data = await fetchAllSessions();
        setSessions(data);
      } catch (err: any) {
        setError(err.message || 'Failed to load schedule data');
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const nextWeek = () => {
      const d = new Date(currentDate);
      d.setDate(d.getDate() + 7);
      setCurrentDate(d);
  };

  const prevWeek = () => {
      const d = new Date(currentDate);
      d.setDate(d.getDate() - 7);
      setCurrentDate(d);
  };

  // Helper to color code based on risk/status
  const getBlockStyle = (session: ISession) => {
      const count = session.anomalies?.length || 0;
      if (session.status === 'not_started') return { bg: 'rgba(100, 116, 139, 0.2)', color: '#cbd5e1', border: 'rgba(100, 116, 139, 0.5)' };
      if (count === 0) return { bg: 'rgba(16, 185, 129, 0.2)', color: '#6ee7b7', border: 'rgba(16, 185, 129, 0.5)' };
      if (count === 1) return { bg: 'rgba(245, 158, 11, 0.2)', color: '#fcd34d', border: 'rgba(245, 158, 11, 0.5)' };
      return { bg: 'rgba(244, 63, 94, 0.2)', color: '#fda4af', border: 'rgba(244, 63, 94, 0.5)' };
  };

  const renderSessionBlock = (session: ISession) => {
    if (!session.startTime) return null;
    
    const startObj = new Date(session.startTime);
    let endObj = session.endTime ? new Date(session.endTime) : new Date(startObj.getTime() + 4 * 60 * 60 * 1000); // default 4 hrs
    
    // Ensure startObj is on the current day we are rendering
    const startHour = startObj.getHours() + startObj.getMinutes() / 60;
    const endHour = endObj.getHours() + endObj.getMinutes() / 60;
    
    if (startHour > END_HOUR || endHour < START_HOUR) return null;

    const visibleStart = Math.max(startHour, START_HOUR);
    const visibleEnd = Math.min(endHour, END_HOUR);
    
    const top = (visibleStart - START_HOUR) * HOUR_HEIGHT;
    const height = Math.max((visibleEnd - visibleStart) * HOUR_HEIGHT, 30); // minimum 30px height

    const style = getBlockStyle(session);
    const patientName = (session.patientId as any)?.name || 'Unknown';

    return (
      <div
        key={session._id}
        className="calendar-block"
        style={{
          top: `${top}px`,
          height: `${height}px`,
          backgroundColor: style.bg,
          borderColor: style.border,
          color: style.color
        }}
        title={`Patient: ${patientName}\nStatus: ${session.status}\nAnomalies: ${session.anomalies?.length || 0}`}
      >
        <div className="block-title">{patientName}</div>
        <div className="block-time">
          {startObj.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})} - {endObj.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
        </div>
      </div>
    );
  };

  return (
    <div className="calendar-layout">
      {/* Sidebar */}
      <div className="calendar-sidebar glass-panel">
        <h3 style={{ marginBottom: '1.5rem', color: 'var(--text-primary)' }}>Calendar View</h3>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
            <button className="btn btn-secondary" onClick={prevWeek} style={{ padding: '0.25rem 0.6rem' }}>&larr;</button>
            <span style={{ fontWeight: 600 }}>Week of {weekDates[0].toLocaleDateString([], { month: 'short', day: 'numeric' })}</span>
            <button className="btn btn-secondary" onClick={nextWeek} style={{ padding: '0.25rem 0.6rem' }}>&rarr;</button>
        </div>

        <h4 style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '1rem' }}>
          Schedule Stats
        </h4>
        {loading ? (
            <div className="spinner"></div>
        ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div className="stat-card">
                    <span style={{ color: 'var(--text-secondary)' }}>Total Sessions</span>
                    <strong style={{ fontSize: '1.25rem' }}>{sessions.length}</strong>
                </div>
                <div className="stat-card" style={{ backgroundColor: 'var(--anomaly-bg)', border: '1px solid rgba(244, 63, 94, 0.2)' }}>
                    <span style={{ color: 'var(--anomaly-warning)' }}>Anomalies</span>
                    <strong style={{ fontSize: '1.25rem', color: 'var(--text-primary)' }}>
                        {sessions.filter(s => s.anomalies && s.anomalies.length > 0).length}
                    </strong>
                </div>
            </div>
        )}
      </div>

      {/* Main Grid */}
      <div className="calendar-main glass-panel">
        {loading ? (
           <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
             <div className="spinner"></div> <span style={{ marginLeft: '1rem', color: 'var(--text-secondary)' }}>Loading schedule...</span>
           </div>
        ) : error ? (
           <div style={{ color: 'var(--anomaly-warning)' }}>{error}</div>
        ) : (
           <div className="calendar-grid">
             {/* Time Column Header */}
             <div className="calendar-col-header" style={{ width: '60px', flex: 'none' }}>GMT</div>
             
             {/* Days Headers */}
             {weekDates.map(date => (
               <div key={date.toISOString()} className={`calendar-col-header ${date.toDateString() === new Date().toDateString() ? 'today' : ''}`}>
                 <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>
                   {date.toLocaleDateString([], { weekday: 'short' })}
                 </div>
                 <div style={{ fontSize: '1.1rem', fontWeight: 600 }}>
                   {date.getDate()}
                 </div>
               </div>
             ))}

             {/* Time Column */}
             <div className="calendar-time-col" style={{ width: '60px', flex: 'none' }}>
               {Array.from({ length: END_HOUR - START_HOUR + 1 }).map((_, i) => {
                 const hour = START_HOUR + i;
                 const timeStr = new Date(2000, 1, 1, hour, 0).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
                 return (
                   <div key={i} className="time-slot" style={{ height: `${HOUR_HEIGHT}px` }}>
                     {timeStr}
                   </div>
                 );
               })}
             </div>

             {/* Days Columns */}
             {weekDates.map(date => {
                const daySessions = sessions.filter(s => {
                    if (!s.startTime) return false;
                    const d = new Date(s.startTime);
                    return d.getDate() === date.getDate() && d.getMonth() === date.getMonth() && d.getFullYear() === date.getFullYear();
                });

                return (
                    <div key={date.toISOString()} className="calendar-day-col">
                        {/* Render Grid Lines */}
                        {Array.from({ length: END_HOUR - START_HOUR }).map((_, i) => (
                            <div key={i} className="grid-line" style={{ top: `${(i+1) * HOUR_HEIGHT}px` }}></div>
                        ))}
                        
                        {/* Render Sessions */}
                        {daySessions.map(renderSessionBlock)}
                    </div>
                );
             })}
           </div>
        )}
      </div>
    </div>
  );
};

export default CalendarView;

import React, { useState } from 'react';
import { startSession, updateSession } from '../services/api';
import type { ScheduleItem } from '../services/api';

interface Props {
  scheduleItem: ScheduleItem;
  schedule: ScheduleItem[];
  onClose: () => void;
  onSuccess: () => void;
}

const IntakeModal: React.FC<Props> = ({ scheduleItem, schedule, onClose, onSuccess }) => {
  const { patient, session } = scheduleItem;
  const isNew = !session;

  const [preWeight, setPreWeight] = useState(session?.preWeight || '');
  const [postWeight, setPostWeight] = useState(session?.postWeight || '');
  const [preBpSystolic, setPreBpSystolic] = useState(session?.vitals?.preBpSystolic || '');
  const [postBpSystolic, setPostBpSystolic] = useState(session?.vitals?.postBpSystolic || '');
  const [notes, setNotes] = useState(session?.nurseNotes || '');
  const [status, setStatus] = useState(session?.status || 'in_progress');
  const [machineId, setMachineId] = useState(session?.machineId || '');
  const [loading, setLoading] = useState(false);

  const MACHINES = ['M-01', 'M-02', 'M-03', 'M-04', 'M-05', 'M-06', 'M-07', 'M-08'];
  
  const availableMachines = MACHINES.filter(mId => {
    const isBusy = schedule.some(s => 
      s.session?.status === 'in_progress' && 
      s.session?.machineId === mId &&
      s.session?._id !== session?._id
    );
    return !isBusy;
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const payload: any = {
      patientId: patient._id,
      status,
      machineId: machineId || undefined,
      nurseNotes: notes,
      vitals: {
         ...session?.vitals,
         preBpSystolic: preBpSystolic ? Number(preBpSystolic) : undefined,
         postBpSystolic: postBpSystolic ? Number(postBpSystolic) : undefined,
      }
    };

    if (preWeight) payload.preWeight = Number(preWeight);
    if (postWeight) payload.postWeight = Number(postWeight);
    
    if (status === 'completed' && session?.status !== 'completed') {
      payload.endTime = new Date().toISOString();
    }

    try {
      if (isNew) {
         await startSession(payload);
      } else {
         await updateSession(session._id, payload);
      }
      onSuccess();
    } catch (err) {
      alert("Error saving session");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <h2>{isNew ? 'Start Session' : 'Manage Session'} for {patient.name}</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '0.875rem' }}>
          Dry Weight: {patient.dryWeight} kg
        </p>

        <form onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
            <div className="form-group">
              <label>Status</label>
              <select className="form-control" value={status} onChange={e => setStatus(e.target.value as any)}>
                <option value="in_progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            </div>
            <div className="form-group">
              <label>Assign Machine</label>
              <select className="form-control" value={machineId} onChange={e => setMachineId(e.target.value)}>
                <option value="">-- None --</option>
                {availableMachines.map(mId => (
                  <option key={mId} value={mId}>{mId.replace('-', ' ')}</option>
                ))}
              </select>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label>Pre-Dialysis Weight (kg)</label>
              <input type="number" step="0.1" className="form-control" value={preWeight} onChange={e => setPreWeight(e.target.value)} required={isNew} />
            </div>
            <div className="form-group">
              <label>Pre-Dialysis Systolic BP</label>
              <input type="number" className="form-control" value={preBpSystolic} onChange={e => setPreBpSystolic(e.target.value)} />
            </div>
            <div className="form-group">
              <label>Post-Dialysis Weight (kg)</label>
              <input type="number" step="0.1" className="form-control" value={postWeight} onChange={e => setPostWeight(e.target.value)} />
            </div>
            <div className="form-group">
              <label>Post-Dialysis Systolic BP</label>
              <input type="number" className="form-control" value={postBpSystolic} onChange={e => setPostBpSystolic(e.target.value)} />
            </div>
          </div>

          <div className="form-group">
            <label>Nurse Notes</label>
            <textarea className="form-control" rows={3} value={notes} onChange={e => setNotes(e.target.value)} placeholder="Enter details..." />
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
            <button type="submit" className="btn" disabled={loading}>
              {loading ? 'Saving...' : 'Save Changes'}
            </button>
            <button type="button" className="btn btn-secondary" onClick={onClose} disabled={loading}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default IntakeModal;

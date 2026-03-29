import React, { useState } from 'react';
import { createPatient } from '../services/api';

interface Props {
  onClose: () => void;
  onSuccess: () => void;
}

const AddPatientModal: React.FC<Props> = ({ onClose, onSuccess }) => {
  const [name, setName] = useState('');
  const [dryWeight, setDryWeight] = useState('');
  const [targetDurationMinutes, setTargetDurationMinutes] = useState('240');
  
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await createPatient({
        name,
        dryWeight: Number(dryWeight),
        targetDurationMinutes: Number(targetDurationMinutes) || 240,
      });
      onSuccess();
    } catch (err) {
      alert("Error saving patient");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <h2>Register New Patient</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '0.875rem' }}>
          Enter their baseline statistics to start tracking dialysis sessions.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input 
              type="text" 
              className="form-control" 
              value={name} 
              onChange={e => setName(e.target.value)} 
              placeholder="e.g. John Doe"
              required 
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
             <div className="form-group">
               <label>Target Dry Weight (kg)</label>
               <input 
                 type="number" 
                 step="0.1" 
                 className="form-control" 
                 value={dryWeight} 
                 onChange={e => setDryWeight(e.target.value)} 
                 placeholder="e.g. 70"
                 required 
               />
             </div>
             <div className="form-group">
               <label>Session Duration (mins)</label>
               <input 
                 type="number" 
                 className="form-control" 
                 value={targetDurationMinutes} 
                 onChange={e => setTargetDurationMinutes(e.target.value)} 
                 placeholder="240"
                 required 
               />
             </div>
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
            <button type="submit" className="btn" disabled={loading}>
              {loading ? 'Registering...' : 'Register Patient'}
            </button>
            <button type="button" className="btn btn-secondary" onClick={onClose} disabled={loading}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddPatientModal;

import { Router } from 'express';
import { Patient } from '../models/Patient';
import { Session } from '../models/Session';
import { Nurse } from '../models/Nurse';
import { detectAnomalies } from '../services/anomalyDetector';

const router = Router();

// GET /api/schedule
// Fetch "today's schedule" with anomaly detection embedded
router.get('/', async (req, res) => {
  try {
    const patients = await Patient.find();
    
    // For simplicity, find the most recent session for each patient.
    // In a full app, we'd query specifically by Date ranges for today.
    // Here we'll just get all sessions and pick the latest per patient.
    const sessions = await Session.find().populate('nurseId').sort({ createdAt: -1 });

    const schedule = patients.map(patient => {
      // Find latest session for this patient
      const latestSession = sessions.find(s => s.patientId.toString() === patient._id.toString());
      
      let anomalies: string[] = [];
      if (latestSession) {
        anomalies = detectAnomalies(latestSession as any, patient as any);
      }

      return {
        patient,
        session: latestSession ? {
          ...latestSession.toObject(),
          nurseName: (latestSession.nurseId as any)?.name || 'Unknown',
          anomalies
        } : null
      };
    });

    res.json(schedule);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
});

export default router;

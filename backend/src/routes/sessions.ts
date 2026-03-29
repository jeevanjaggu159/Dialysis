import { Router } from 'express';
import { Session } from '../models/Session';
import { Patient } from '../models/Patient';
import { Nurse } from '../models/Nurse';
import { AuthRequest } from '../middleware/authMiddleware';
import { detectAnomalies } from '../services/anomalyDetector';

const router = Router();

// POST /api/sessions
// Record a dialysis session event
router.post('/', async (req: AuthRequest, res) => {
  try {
    const { patientId, status, startTime, endTime, preWeight, postWeight, vitals, machineId, nurseNotes } = req.body;
    
    // Prioritize manual nurse assignment from body, fallback to authenticated user
    const nurseId = req.body.nurseId || req.nurse?._id;

    const patient = await Patient.findById(patientId);
    if (!patient) return res.status(404).json({ error: "Patient not found" });

    const newSession = new Session({
      patientId,
      status: status || 'in_progress',
      startTime: startTime || new Date(),
      endTime,
      preWeight,
      postWeight,
      vitals,
      machineId,
      nurseId,
      nurseNotes
    });

    await newSession.save();
    res.status(201).json(newSession);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
});

// PUT /api/sessions/:id
// Update session (e.g. exit vitals, notes, completion)
router.put('/:id', async (req: AuthRequest, res) => {
  try {
    // Prioritize manual nurse assignment from body, fallback to authenticated user
    const updateData = { 
      ...req.body, 
      nurseId: req.body.nurseId || req.nurse?._id 
    };
    
    const updated = await Session.findByIdAndUpdate(req.params.id, updateData, { new: true });
    if (!updated) return res.status(404).json({ error: "Session not found" });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
});

// PUT /api/sessions/:id/notes
// Explicitly edit session notes only
router.put('/:id/notes', async (req, res) => {
  try {
    const { nurseNotes } = req.body;
    const updated = await Session.findByIdAndUpdate(
      req.params.id, 
      { $set: { nurseNotes } }, 
      { new: true }
    );
    if (!updated) return res.status(404).json({ error: "Session not found" });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
});
// GET /api/sessions/calendar
// Fetch all sessions with populated patient details for the Calendar View
router.get('/calendar', async (req, res) => {
  try {
    const sessions = await Session.find().populate('patientId').sort({ startTime: 1 });
    
    const sessionsWithAnomalies = sessions.map(session => {
      const sObj = session.toObject();
      const patient = sObj.patientId as any;
      if (!patient) return sObj;
      
      return {
        ...sObj,
        anomalies: detectAnomalies(sObj as any, patient)
      };
    });

    res.json(sessionsWithAnomalies);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
});

// Fetch historical sessions for a specific patient for charts
router.get('/patient/:patientId', async (req, res) => {
  try {
    const sessions = await Session.find({ patientId: req.params.patientId })
      .populate('patientId')
      .sort({ startTime: 1 }); // Ascending order for charts

    const sessionsWithAnomalies = sessions.map(session => {
      const sObj = session.toObject();
      const patient = sObj.patientId as any;
      if (!patient) return sObj;

      return {
        ...sObj,
        anomalies: detectAnomalies(sObj as any, patient)
      };
    });

    res.json(sessionsWithAnomalies);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
});

export default router;

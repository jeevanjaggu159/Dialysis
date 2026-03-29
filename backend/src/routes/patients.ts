import { Router } from 'express';
import { Patient } from '../models/Patient';

const router = Router();

// POST /api/patients
router.post('/', async (req, res) => {
  try {
    const { name, dryWeight, targetDurationMinutes } = req.body;
    
    if (!name || dryWeight === undefined) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const newPatient = new Patient({
      name,
      dryWeight,
      targetDurationMinutes: targetDurationMinutes || 240
    });
    
    await newPatient.save();
    res.status(201).json(newPatient);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
});

export default router;

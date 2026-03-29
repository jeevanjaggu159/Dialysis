import { Router } from 'express';
import jwt from 'jsonwebtoken';
import { Nurse } from '../models/Nurse';

const router = Router();

const generateToken = (id: string) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'fallback_secret', {
    expiresIn: '30d',
  });
};

// POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const nurseExists = await Nurse.findOne({ email });
    if (nurseExists) {
      return res.status(400).json({ error: 'Nurse already exists' });
    }

    const nurse = await Nurse.create({ name, email, password });

    if (nurse) {
      res.status(201).json({
        _id: nurse._id,
        name: nurse.name,
        email: nurse.email,
        token: generateToken(nurse._id.toString()),
      });
    } else {
      res.status(400).json({ error: 'Invalid nurse data' });
    }
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const nurse = await Nurse.findOne({ email });

    if (nurse && (await nurse.matchPassword(password))) {
      res.json({
        _id: nurse._id,
        name: nurse.name,
        email: nurse.email,
        token: generateToken(nurse._id.toString()),
      });
    } else {
      res.status(401).json({ error: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
});

// GET /api/auth/nurses
// List all clinical staff (safe fields only)
router.get('/nurses', async (req, res) => {
  try {
    const nurses = await Nurse.find({}, 'name _id');
    res.json(nurses);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
});

export default router;

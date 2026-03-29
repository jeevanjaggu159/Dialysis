import express from 'express';
import cors from 'cors'; // Force restart comment
import { env } from './config/env';
import { connectDB } from './config/mongo';

import patientRoutes from './routes/patients';
import sessionRoutes from './routes/sessions';
import scheduleRoutes from './routes/schedule';
import authRoutes from './routes/auth';
import { protect } from './middleware/authMiddleware';

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/patients', protect, patientRoutes);
app.use('/api/sessions', protect, sessionRoutes);
app.use('/api/schedule', protect, scheduleRoutes);

// Trigger restart
// Wait for DB to connect before listening
connectDB().then(() => {
  if (require.main === module) {
    app.listen(env.PORT, () => {
      console.log(`Backend listening on port ${env.PORT}`);
    });
  }
});

export default app;

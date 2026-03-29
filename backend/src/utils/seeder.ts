import { Patient } from '../models/Patient';
import { Session } from '../models/Session';

export const runSeeder = async () => {
  try {
    // Clear existing
    await Patient.deleteMany();
    await Session.deleteMany();

    // Create patients
    const patients = await Patient.insertMany([
      { name: 'Alice Smith', dryWeight: 65, targetDurationMinutes: 240 },
      { name: 'Bob Jones', dryWeight: 80, targetDurationMinutes: 240 },
      { name: 'Charlie Davis', dryWeight: 75, targetDurationMinutes: 210 },
      { name: 'Diana Prince', dryWeight: 60, targetDurationMinutes: 240 },
    ]);

    // Create sessions
    await Session.create({
      patientId: patients[0]._id,
      status: 'in_progress',
      startTime: new Date(Date.now() - 60 * 60 * 1000), // 1 hour ago
      preWeight: 66, // +1kg (Normal)
      vitals: { preBpSystolic: 120, preBpDiastolic: 80 },
      nurseNotes: 'Patient feeling good.',
    });

    await Session.create({
      patientId: patients[1]._id,
      status: 'completed',
      startTime: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
      endTime: new Date(),
      preWeight: 84.5, // +4.5kg (Anomaly: > 5% and > 3.5kg)
      postWeight: 80.5,
      vitals: { preBpSystolic: 150, preBpDiastolic: 95, postBpSystolic: 145, postBpDiastolic: 90 },
      nurseNotes: 'Patient showed excessive fluid weight gain.',
    });

    await Session.create({
      patientId: patients[2]._id,
      status: 'completed',
      startTime: new Date(Date.now() - 3 * 60 * 60 * 1000 - 30 * 60 * 1000), // 3.5 hrs ago
      endTime: new Date(),
      preWeight: 76.5,
      postWeight: 75.1,
      vitals: { preBpSystolic: 130, postBpSystolic: 125 },
      nurseNotes: 'Routine dialysis complete.',
    });
    
    console.log('Default Seed Data Injected!');
  } catch (error) {
    console.error('Error injecting seed data:', error);
  }
};

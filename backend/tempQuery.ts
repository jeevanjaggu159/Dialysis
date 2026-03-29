import mongoose from 'mongoose';
import { connectDB } from './src/config/mongo';
import { Patient } from './src/models/Patient';
import { Session } from './src/models/Session';

const showDb = async () => {
  await connectDB(); // Boot memory db and seed

  const patients = await Patient.find();
  const sessions = await Session.find();

  console.log('\n--- CURRENT PATIENTS ---');
  console.table(patients.map(p => ({
    ID: p._id.toString(),
    Name: p.name,
    DryWeight: p.dryWeight,
    TargetDuration: p.targetDurationMinutes
  })));

  console.log('\n--- CURRENT SESSIONS ---');
  console.table(sessions.map(s => ({
    Status: s.status,
    PatientID: s.patientId.toString(),
    PreWeight: s.preWeight,
    PostWeight: s.postWeight,
    SystolicBpOut: s.vitals?.postBpSystolic || 'N/A'
  })));

  process.exit(0);
};

showDb();

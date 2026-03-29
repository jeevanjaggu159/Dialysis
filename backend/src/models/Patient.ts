import mongoose from 'mongoose';

export interface IPatient {
  _id?: string;
  name: string;
  dryWeight: number; // target weight in kg
  targetDurationMinutes: number; // expected session length, usually 240 (4 hours)
  createdAt?: Date;
  updatedAt?: Date;
}

const patientSchema = new mongoose.Schema<IPatient>(
  {
    name: { type: String, required: true },
    dryWeight: { type: Number, required: true },
    targetDurationMinutes: { type: Number, default: 240 },
  },
  { timestamps: true }
);

export const Patient = mongoose.model<IPatient>('Patient', patientSchema);

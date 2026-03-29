import mongoose from 'mongoose';
import { IPatient } from './Patient';

export interface IVitals {
  preBpSystolic?: number;
  preBpDiastolic?: number;
  postBpSystolic?: number;
  postBpDiastolic?: number;
}

export type SessionStatus = 'not_started' | 'in_progress' | 'completed';

export interface ISession {
  _id?: string | mongoose.Types.ObjectId;
  patientId: mongoose.Types.ObjectId | IPatient;
  status: SessionStatus;
  startTime?: Date;
  endTime?: Date;
  machineId?: string;
  nurseId?: mongoose.Types.ObjectId | any;
  nurseNotes?: string;
  preWeight?: number;
  postWeight?: number;
  vitals: IVitals;
  anomalies?: string[]; // computed and injected dynamically on retrieval, or persisted
  createdAt?: Date;
  updatedAt?: Date;
}

const sessionSchema = new mongoose.Schema<ISession>(
  {
    patientId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'Patient',
    },
    status: {
      type: String,
      enum: ['not_started', 'in_progress', 'completed'],
      default: 'not_started',
    },
    startTime: { type: Date },
    endTime: { type: Date },
    machineId: { type: String },
    nurseNotes: { type: String },
    preWeight: { type: Number },
    postWeight: { type: Number },
    vitals: {
      preBpSystolic: { type: Number },
      preBpDiastolic: { type: Number },
      postBpSystolic: { type: Number },
      postBpDiastolic: { type: Number },
    },
    nurseId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Nurse',
    },
  },
  { timestamps: true }
);

export const Session = mongoose.model<ISession>('Session', sessionSchema);

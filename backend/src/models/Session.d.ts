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
    nurseNotes?: string;
    preWeight?: number;
    postWeight?: number;
    vitals: IVitals;
    anomalies?: string[];
    createdAt?: Date;
    updatedAt?: Date;
}
export declare const Session: mongoose.Model<ISession, {}, {}, {}, mongoose.Document<unknown, {}, ISession, {}, mongoose.DefaultSchemaOptions> & ISession & Required<{
    _id: string | mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, ISession>;
//# sourceMappingURL=Session.d.ts.map
import mongoose from 'mongoose';
export interface IPatient {
    _id?: string;
    name: string;
    dryWeight: number;
    targetDurationMinutes: number;
    createdAt?: Date;
    updatedAt?: Date;
}
export declare const Patient: mongoose.Model<IPatient, {}, {}, {}, mongoose.Document<unknown, {}, IPatient, {}, mongoose.DefaultSchemaOptions> & IPatient & Required<{
    _id: string;
}> & {
    __v: number;
} & {
    id: string;
}, any, IPatient>;
//# sourceMappingURL=Patient.d.ts.map
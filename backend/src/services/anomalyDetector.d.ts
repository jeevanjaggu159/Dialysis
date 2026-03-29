import { ISession } from '../models/Session';
import { IPatient } from '../models/Patient';
export declare enum AnomalyType {
    EXCESS_WEIGHT_GAIN = "EXCESS_WEIGHT_GAIN",
    HIGH_POST_BP = "HIGH_POST_BP",
    SHORT_DURATION = "SHORT_DURATION",
    LONG_DURATION = "LONG_DURATION"
}
export declare const detectAnomalies: (session: ISession, patient: IPatient) => string[];
//# sourceMappingURL=anomalyDetector.d.ts.map
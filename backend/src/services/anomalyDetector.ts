import { env } from '../config/env';
import { ISession } from '../models/Session';
import { IPatient } from '../models/Patient';

export enum AnomalyType {
  EXCESS_WEIGHT_GAIN = "EXCESS_WEIGHT_GAIN",
  HIGH_POST_BP = "HIGH_POST_BP",
  SHORT_DURATION = "SHORT_DURATION",
  LONG_DURATION = "LONG_DURATION"
}

export const detectAnomalies = (session: ISession, patient: IPatient): string[] => {
  const anomalies: string[] = [];
  
  if (session.status === 'not_started') return anomalies;

  // 1. Interdialytic Weight Gain (IDWG)
  if (session.preWeight && patient.dryWeight) {
    const gain = session.preWeight - patient.dryWeight;
    const maxPercentGain = patient.dryWeight * (env.ANOMALY_IDWG_PERCENT / 100);
    
    if (gain > maxPercentGain || gain > env.ANOMALY_IDWG_ABSOLUTE_KG) {
      anomalies.push(AnomalyType.EXCESS_WEIGHT_GAIN);
    }
  }

  // 2. High Post-Dialysis Systolic BP
  // This usually happens post-dialysis when status is completed
  if (session.status === 'completed' && session.vitals?.postBpSystolic) {
    if (session.vitals.postBpSystolic > env.ANOMALY_HIGH_SYSTOLIC_BP) {
      anomalies.push(AnomalyType.HIGH_POST_BP);
    }
  }

  // 3. Duration Anomalies
  // Assessed when completed
  if (session.status === 'completed' && session.startTime && session.endTime) {
    const durationMs = new Date(session.endTime).getTime() - new Date(session.startTime).getTime();
    const durationMinutes = durationMs / (1000 * 60);
    const target = patient.targetDurationMinutes || 240; // fallback to 240 if not set
    
    if (durationMinutes < (target - env.ANOMALY_DURATION_DEVIATION_MINUTES)) {
      anomalies.push(AnomalyType.SHORT_DURATION);
    } else if (durationMinutes > (target + env.ANOMALY_DURATION_DEVIATION_MINUTES)) {
      anomalies.push(AnomalyType.LONG_DURATION);
    }
  }

  return anomalies;
}

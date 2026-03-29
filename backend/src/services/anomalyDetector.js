"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.detectAnomalies = exports.AnomalyType = void 0;
const env_1 = require("../config/env");
const Session_1 = require("../models/Session");
const Patient_1 = require("../models/Patient");
var AnomalyType;
(function (AnomalyType) {
    AnomalyType["EXCESS_WEIGHT_GAIN"] = "EXCESS_WEIGHT_GAIN";
    AnomalyType["HIGH_POST_BP"] = "HIGH_POST_BP";
    AnomalyType["SHORT_DURATION"] = "SHORT_DURATION";
    AnomalyType["LONG_DURATION"] = "LONG_DURATION";
})(AnomalyType || (exports.AnomalyType = AnomalyType = {}));
const detectAnomalies = (session, patient) => {
    const anomalies = [];
    if (session.status === 'not_started')
        return anomalies;
    // 1. Interdialytic Weight Gain (IDWG)
    if (session.preWeight && patient.dryWeight) {
        const gain = session.preWeight - patient.dryWeight;
        const maxPercentGain = patient.dryWeight * (env_1.env.ANOMALY_IDWG_PERCENT / 100);
        if (gain > maxPercentGain || gain > env_1.env.ANOMALY_IDWG_ABSOLUTE_KG) {
            anomalies.push(AnomalyType.EXCESS_WEIGHT_GAIN);
        }
    }
    // 2. High Post-Dialysis Systolic BP
    // This usually happens post-dialysis when status is completed
    if (session.status === 'completed' && session.vitals?.postBpSystolic) {
        if (session.vitals.postBpSystolic > env_1.env.ANOMALY_HIGH_SYSTOLIC_BP) {
            anomalies.push(AnomalyType.HIGH_POST_BP);
        }
    }
    // 3. Duration Anomalies
    // Assessed when completed
    if (session.status === 'completed' && session.startTime && session.endTime) {
        const durationMs = new Date(session.endTime).getTime() - new Date(session.startTime).getTime();
        const durationMinutes = durationMs / (1000 * 60);
        const target = patient.targetDurationMinutes || 240; // fallback to 240 if not set
        if (durationMinutes < (target - env_1.env.ANOMALY_DURATION_DEVIATION_MINUTES)) {
            anomalies.push(AnomalyType.SHORT_DURATION);
        }
        else if (durationMinutes > (target + env_1.env.ANOMALY_DURATION_DEVIATION_MINUTES)) {
            anomalies.push(AnomalyType.LONG_DURATION);
        }
    }
    return anomalies;
};
exports.detectAnomalies = detectAnomalies;
//# sourceMappingURL=anomalyDetector.js.map
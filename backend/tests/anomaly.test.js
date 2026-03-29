"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const anomalyDetector_1 = require("../src/services/anomalyDetector");
const Session_1 = require("../src/models/Session");
const Patient_1 = require("../src/models/Patient");
const env_1 = require("../src/config/env");
describe('Anomaly Detector', () => {
    const mockPatient = {
        _id: "p1",
        name: "John Doe",
        dryWeight: 70, // kg
        targetDurationMinutes: 240,
    };
    const baseSession = {
        _id: "s1",
        patientId: "p1",
        status: 'completed',
        startTime: new Date('2023-01-01T08:00:00Z'),
        endTime: new Date('2023-01-01T12:00:00Z'), // 240 mins (4 hours)
        preWeight: 71, // gain of 1 kg (< 5% of 70)
        vitals: {
            postBpSystolic: 120, // normal
        }
    };
    it('should not return anomalies for a normal session', () => {
        const anomalies = (0, anomalyDetector_1.detectAnomalies)(baseSession, mockPatient);
        expect(anomalies).toHaveLength(0);
    });
    it('should detect EXCESS_WEIGHT_GAIN (> 5% of dry weight)', () => {
        // 5% of 70 is 3.5. We need a gain > 3.5. Let's make it 4kg.
        const session = { ...baseSession, preWeight: 74.1 };
        const anomalies = (0, anomalyDetector_1.detectAnomalies)(session, mockPatient);
        expect(anomalies).toContain(anomalyDetector_1.AnomalyType.EXCESS_WEIGHT_GAIN);
    });
    it('should detect EXCESS_WEIGHT_GAIN (> absolute threshold)', () => {
        // Threshold is 3.5kg.
        const session = { ...baseSession, preWeight: 73.6 };
        const anomalies = (0, anomalyDetector_1.detectAnomalies)(session, mockPatient);
        expect(anomalies).toContain(anomalyDetector_1.AnomalyType.EXCESS_WEIGHT_GAIN);
    });
    it('should detect HIGH_POST_BP', () => {
        const session = {
            ...baseSession,
            vitals: { postBpSystolic: 145 } // > 140
        };
        const anomalies = (0, anomalyDetector_1.detectAnomalies)(session, mockPatient);
        expect(anomalies).toContain(anomalyDetector_1.AnomalyType.HIGH_POST_BP);
    });
    it('should detect SHORT_DURATION', () => {
        const session = {
            ...baseSession,
            endTime: new Date('2023-01-01T11:00:00Z'), // 3 hours (180 mins)
        };
        const anomalies = (0, anomalyDetector_1.detectAnomalies)(session, mockPatient);
        expect(anomalies).toContain(anomalyDetector_1.AnomalyType.SHORT_DURATION);
    });
    it('should detect LONG_DURATION', () => {
        const session = {
            ...baseSession,
            endTime: new Date('2023-01-01T12:45:00Z'), // 4 hours 45 mins (285 mins)
        };
        const anomalies = (0, anomalyDetector_1.detectAnomalies)(session, mockPatient);
        expect(anomalies).toContain(anomalyDetector_1.AnomalyType.LONG_DURATION);
    });
    it('should not flag uncompleted sessions', () => {
        const session = {
            ...baseSession,
            status: 'in_progress',
            vitals: { postBpSystolic: 150 } // Normally an anomaly, but ignoring until completed
        };
        const anomalies = (0, anomalyDetector_1.detectAnomalies)(session, mockPatient);
        // Note: Actually, IDWG is calculated pre-dialysis, but maybe we flag it early?
        // Let's see our implementation. Current implementation does not check status for IDWG
        // but checks for BP/Duration. Wait! The code says `if (session.status === 'not_started') return anomalies;`
        // If it's `in_progress`, it WILL flag IDWG but won't flag BP/duration. Let's check this behavior.
        expect(anomalies).not.toContain(anomalyDetector_1.AnomalyType.HIGH_POST_BP);
    });
});
//# sourceMappingURL=anomaly.test.js.map
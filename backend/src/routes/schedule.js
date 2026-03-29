"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const Patient_1 = require("../models/Patient");
const Session_1 = require("../models/Session");
const anomalyDetector_1 = require("../services/anomalyDetector");
const router = (0, express_1.Router)();
// GET /api/schedule
// Fetch "today's schedule" with anomaly detection embedded
router.get('/', async (req, res) => {
    try {
        const patients = await Patient_1.Patient.find();
        // For simplicity, find the most recent session for each patient.
        // In a full app, we'd query specifically by Date ranges for today.
        // Here we'll just get all sessions and pick the latest per patient.
        const sessions = await Session_1.Session.find().sort({ createdAt: -1 });
        const schedule = patients.map(patient => {
            // Find latest session for this patient
            const latestSession = sessions.find(s => s.patientId.toString() === patient._id.toString());
            let anomalies = [];
            if (latestSession) {
                anomalies = (0, anomalyDetector_1.detectAnomalies)(latestSession, patient);
            }
            return {
                patient,
                session: latestSession ? {
                    ...latestSession.toObject(),
                    anomalies
                } : null
            };
        });
        res.json(schedule);
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
});
exports.default = router;
//# sourceMappingURL=schedule.js.map
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const Session_1 = require("../models/Session");
const Patient_1 = require("../models/Patient");
const router = (0, express_1.Router)();
// POST /api/sessions
// Record a dialysis session event
router.post('/', async (req, res) => {
    try {
        const { patientId, status, startTime, endTime, preWeight, postWeight, vitals, machineId, nurseNotes } = req.body;
        const patient = await Patient_1.Patient.findById(patientId);
        if (!patient)
            return res.status(404).json({ error: "Patient not found" });
        const newSession = new Session_1.Session({
            patientId,
            status: status || 'in_progress',
            startTime: startTime || new Date(),
            endTime,
            preWeight,
            postWeight,
            vitals,
            machineId,
            nurseNotes
        });
        await newSession.save();
        res.status(201).json(newSession);
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
});
// PUT /api/sessions/:id
// Update session (e.g. exit vitals, notes, completion)
router.put('/:id', async (req, res) => {
    try {
        const updated = await Session_1.Session.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updated)
            return res.status(404).json({ error: "Session not found" });
        res.json(updated);
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
});
// PUT /api/sessions/:id/notes
// Explicitly edit session notes only
router.put('/:id/notes', async (req, res) => {
    try {
        const { nurseNotes } = req.body;
        const updated = await Session_1.Session.findByIdAndUpdate(req.params.id, { $set: { nurseNotes } }, { new: true });
        if (!updated)
            return res.status(404).json({ error: "Session not found" });
        res.json(updated);
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
});
// GET /api/sessions/calendar
// Fetch all sessions with populated patient details for the Calendar View
router.get('/calendar', async (req, res) => {
    try {
        const sessions = await Session_1.Session.find().populate('patientId').sort({ startTime: 1 });
        res.json(sessions);
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
});
// GET /api/sessions/patient/:patientId
// Fetch historical sessions for a specific patient for charts
router.get('/patient/:patientId', async (req, res) => {
    try {
        const sessions = await Session_1.Session.find({ patientId: req.params.patientId })
            .sort({ startTime: 1 }); // Ascending order for charts
        res.json(sessions);
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
});
exports.default = router;
//# sourceMappingURL=sessions.js.map
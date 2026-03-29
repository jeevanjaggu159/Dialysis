"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const Patient_1 = require("../models/Patient");
const router = (0, express_1.Router)();
// POST /api/patients
router.post('/', async (req, res) => {
    try {
        const { name, dryWeight, targetDurationMinutes } = req.body;
        if (!name || dryWeight === undefined) {
            return res.status(400).json({ error: "Missing required fields" });
        }
        const newPatient = new Patient_1.Patient({
            name,
            dryWeight,
            targetDurationMinutes: targetDurationMinutes || 240
        });
        await newPatient.save();
        res.status(201).json(newPatient);
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
});
exports.default = router;
//# sourceMappingURL=patients.js.map
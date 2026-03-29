"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const env_1 = require("./src/config/env");
const Patient_1 = require("./src/models/Patient");
const Session_1 = require("./src/models/Session");
const seedDB = async () => {
    try {
        await mongoose_1.default.connect(env_1.env.MONGO_URI);
        console.log('MongoDB Connected to seed data');
        // Clear existing
        await Patient_1.Patient.deleteMany();
        await Session_1.Session.deleteMany();
        console.log('Cleared existing data');
        // Create 3 patients
        const patients = await Patient_1.Patient.insertMany([
            { name: 'Alice Smith', dryWeight: 65, targetDurationMinutes: 240 },
            { name: 'Bob Jones', dryWeight: 80, targetDurationMinutes: 240 },
            { name: 'Charlie Davis', dryWeight: 75, targetDurationMinutes: 210 },
            { name: 'Diana Prince', dryWeight: 60, targetDurationMinutes: 240 },
        ]);
        // Create a normal in-progress session for Alice
        await Session_1.Session.create({
            patientId: patients[0]._id,
            status: 'in_progress',
            startTime: new Date(Date.now() - 60 * 60 * 1000), // 1 hour ago
            preWeight: 66, // +1kg (Normal)
            vitals: {
                preBpSystolic: 120,
                preBpDiastolic: 80,
            },
            nurseNotes: 'Patient feeling good.',
        });
        // Create an anomalous ended session for Bob (High IDWG and High Post BP)
        await Session_1.Session.create({
            patientId: patients[1]._id,
            status: 'completed',
            startTime: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
            endTime: new Date(),
            preWeight: 84.5, // +4.5kg (Anomaly: > 5% and > 3.5kg)
            postWeight: 80.5,
            vitals: {
                preBpSystolic: 150,
                preBpDiastolic: 95,
                postBpSystolic: 145, // Anomaly: > 140
                postBpDiastolic: 90,
            },
            nurseNotes: 'Patient showed excessive fluid weight gain.',
        });
        // Create a normal completed session for Charlie
        await Session_1.Session.create({
            patientId: patients[2]._id,
            status: 'completed',
            startTime: new Date(Date.now() - 3 * 60 * 60 * 1000 - 30 * 60 * 1000), // 3.5 hrs ago (target 210 mins)
            endTime: new Date(),
            preWeight: 76.5,
            postWeight: 75.1,
            vitals: {
                preBpSystolic: 130,
                postBpSystolic: 125,
            },
            nurseNotes: 'Routine dialysis complete.',
        });
        // Diana Prince has no session (Not Started)
        console.log('Database Seeded Successfully!');
        process.exit(0);
    }
    catch (error) {
        console.error('Error seeding DB:', error);
        process.exit(1);
    }
};
seedDB();
//# sourceMappingURL=seed.js.map
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Session = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const Patient_1 = require("./Patient");
const sessionSchema = new mongoose_1.default.Schema({
    patientId: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        required: true,
        ref: 'Patient',
    },
    status: {
        type: String,
        enum: ['not_started', 'in_progress', 'completed'],
        default: 'not_started',
    },
    startTime: { type: Date },
    endTime: { type: Date },
    machineId: { type: String },
    nurseNotes: { type: String },
    preWeight: { type: Number },
    postWeight: { type: Number },
    vitals: {
        preBpSystolic: { type: Number },
        preBpDiastolic: { type: Number },
        postBpSystolic: { type: Number },
        postBpDiastolic: { type: Number },
    },
}, { timestamps: true });
exports.Session = mongoose_1.default.model('Session', sessionSchema);
//# sourceMappingURL=Session.js.map
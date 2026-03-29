"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Patient = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const patientSchema = new mongoose_1.default.Schema({
    name: { type: String, required: true },
    dryWeight: { type: Number, required: true },
    targetDurationMinutes: { type: Number, default: 240 },
}, { timestamps: true });
exports.Patient = mongoose_1.default.model('Patient', patientSchema);
//# sourceMappingURL=Patient.js.map
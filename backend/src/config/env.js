"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.env = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
// Default thresholds for anomalies explicitly defined
exports.env = {
    PORT: process.env.PORT || 5000,
    MONGO_URI: process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/dialysis_app',
    // Anomaly Thresholds (configurable via env)
    ANOMALY_IDWG_PERCENT: Number(process.env.ANOMALY_IDWG_PERCENT) || 5.0, // 5% of dry weight
    ANOMALY_IDWG_ABSOLUTE_KG: Number(process.env.ANOMALY_IDWG_ABSOLUTE_KG) || 3.5, // 3.5 kg
    ANOMALY_HIGH_SYSTOLIC_BP: Number(process.env.ANOMALY_HIGH_SYSTOLIC_BP) || 140, // mmHg
    // Dialysis usually aims for 4 hours (240 min). Permitted deviation before flagging
    ANOMALY_DURATION_DEVIATION_MINUTES: Number(process.env.ANOMALY_DURATION_DEVIATION_MINUTES) || 30,
};
//# sourceMappingURL=env.js.map
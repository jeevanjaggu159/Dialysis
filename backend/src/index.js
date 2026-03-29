"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const env_1 = require("./config/env");
const mongo_1 = require("./config/mongo");
const patients_1 = __importDefault(require("./routes/patients"));
const sessions_1 = __importDefault(require("./routes/sessions"));
const schedule_1 = __importDefault(require("./routes/schedule"));
const app = (0, express_1.default)();
// Middleware
app.use((0, cors_1.default)());
app.use(express_1.default.json());
// Load Database
(0, mongo_1.connectDB)();
// API Routes
app.use('/api/patients', patients_1.default);
app.use('/api/sessions', sessions_1.default);
app.use('/api/schedule', schedule_1.default);
// Export app for testing, or listen if not tested
if (require.main === module) {
    app.listen(env_1.env.PORT, () => {
        console.log(`Backend listening on port ${env_1.env.PORT}`);
    });
}
exports.default = app;
//# sourceMappingURL=index.js.map
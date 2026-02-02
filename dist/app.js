"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const morgan_1 = __importDefault(require("morgan"));
const dotenv_1 = __importDefault(require("dotenv"));
const product_routes_1 = require("./routes/product.routes");
const auth_routes_1 = require("./routes/auth.routes");
const error_middleware_1 = require("./middleware/error.middleware");
const httpErrors_1 = require("./errors/httpErrors");
class App {
    constructor(port = process.env.PORT || 8000) {
        dotenv_1.default.config();
        this.app = (0, express_1.default)();
        this.port = port;
        this.initializeMiddlewares();
        this.initializeRoutes();
        this.initializeErrorHandling();
    }
    initializeMiddlewares() {
        this.app.use(express_1.default.json());
        this.app.use(express_1.default.urlencoded({ extended: true }));
        this.app.use((0, cors_1.default)({
            origin: '*',
            methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
            allowedHeaders: ['Content-Type', 'Authorization'],
        }));
        this.app.use((0, helmet_1.default)());
        this.app.use((0, morgan_1.default)('combined'));
    }
    initializeRoutes() {
        // Health check
        this.app.get('/health', (_req, res) => {
            res.status(200).json({ status: 'ok' });
        });
        // Domain routes
        (0, auth_routes_1.registerAuthRoutes)(this.app);
        (0, product_routes_1.registerProductRoutes)(this.app);
        // 404 handler for unmatched routes
        this.app.all('*', (req) => {
            throw new httpErrors_1.NotFoundError(`Route ${req.method} ${req.originalUrl} not found`);
        });
    }
    initializeErrorHandling() {
        this.app.use(error_middleware_1.errorMiddleware);
    }
    startServer() {
        this.app.listen(this.port, () => {
            // eslint-disable-next-line no-console
            console.log(`Server is running on port ${this.port}`);
        });
    }
    getServer() {
        return this.app;
    }
}
exports.default = App;

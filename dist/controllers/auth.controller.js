"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const httpErrors_1 = require("../errors/httpErrors");
const DEMO_USER = {
    id: '1',
    email: 'demo@example.com',
    password: 'password123', // In real apps use hashed passwords & a database
};
class AuthController {
    constructor() {
        this.login = (req, res, next) => {
            try {
                const { email, password } = req.body;
                if (!email || !password) {
                    throw new httpErrors_1.BadRequestError('Email and password are required');
                }
                if (email !== DEMO_USER.email || password !== DEMO_USER.password) {
                    throw new httpErrors_1.BadRequestError('Invalid credentials');
                }
                const secret = process.env.JWT_SECRET || 'dev-secret';
                const expiresIn = '1h';
                const token = jsonwebtoken_1.default.sign({ userId: DEMO_USER.id, email: DEMO_USER.email }, secret, { expiresIn });
                res.status(200).json({
                    success: true,
                    token,
                    user: {
                        id: DEMO_USER.id,
                        email: DEMO_USER.email,
                    },
                });
            }
            catch (error) {
                next(error);
            }
        };
    }
}
exports.AuthController = AuthController;

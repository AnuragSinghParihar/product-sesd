"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorMiddleware = void 0;
const httpErrors_1 = require("../errors/httpErrors");
const errorMiddleware = (err, _req, res, _next) => {
    if (err instanceof httpErrors_1.HttpError) {
        return res.status(err.statusCode).json({
            success: false,
            message: err.message,
        });
    }
    // eslint-disable-next-line no-console
    console.error('Unexpected error:', err);
    return res.status(500).json({
        success: false,
        message: 'Internal server error',
    });
};
exports.errorMiddleware = errorMiddleware;

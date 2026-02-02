"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateRequest = void 0;
const zod_1 = require("zod");
const httpErrors_1 = require("../errors/httpErrors");
const validateRequest = (schema, location = 'body') => (req, _res, next) => {
    try {
        const data = location === 'body'
            ? req.body
            : location === 'query'
                ? req.query
                : req.params;
        schema.parse(data);
        next();
    }
    catch (error) {
        if (error instanceof zod_1.ZodError) {
            const message = error.errors.map((e) => e.message).join(', ');
            next(new httpErrors_1.BadRequestError(message));
        }
        else {
            next(error);
        }
    }
};
exports.validateRequest = validateRequest;

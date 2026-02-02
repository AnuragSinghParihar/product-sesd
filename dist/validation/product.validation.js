"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.queryProductSchema = exports.updateProductSchema = exports.createProductSchema = void 0;
const zod_1 = require("zod");
exports.createProductSchema = zod_1.z.object({
    name: zod_1.z.string().min(1, 'Name is required'),
    description: zod_1.z.string().optional(),
    price: zod_1.z.number().positive('Price must be positive'),
    category: zod_1.z.string().optional(),
    inStock: zod_1.z.boolean().default(true),
});
exports.updateProductSchema = exports.createProductSchema.partial();
exports.queryProductSchema = zod_1.z.object({
    search: zod_1.z.string().optional(),
    category: zod_1.z.string().optional(),
    minPrice: zod_1.z
        .string()
        .transform((val) => Number(val))
        .optional()
        .or(zod_1.z.number().optional()),
    maxPrice: zod_1.z
        .string()
        .transform((val) => Number(val))
        .optional()
        .or(zod_1.z.number().optional()),
    inStock: zod_1.z
        .string()
        .transform((val) => val === 'true')
        .optional(),
    sortBy: zod_1.z.enum(['name', 'price', 'createdAt']).optional(),
    sortOrder: zod_1.z.enum(['asc', 'desc']).optional(),
    page: zod_1.z
        .string()
        .transform((val) => Number(val))
        .optional()
        .or(zod_1.z.number().optional()),
    limit: zod_1.z
        .string()
        .transform((val) => Number(val))
        .optional()
        .or(zod_1.z.number().optional()),
});

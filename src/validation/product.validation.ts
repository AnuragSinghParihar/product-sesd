import { z } from 'zod';

export const createProductSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  description: z.string().optional(),
  price: z.number().positive('Price must be positive'),
  category: z.string().optional(),
  inStock: z.boolean().default(true),
});

export const updateProductSchema = createProductSchema.partial();

export const queryProductSchema = z.object({
  search: z.string().optional(),
  category: z.string().optional(),
  minPrice: z
    .string()
    .transform((val: string) => Number(val))
    .optional()
    .or(z.number().optional()),
  maxPrice: z
    .string()
    .transform((val: string) => Number(val))
    .optional()
    .or(z.number().optional()),
  inStock: z
    .string()
    .transform((val: string) => val === 'true')
    .optional(),
  sortBy: z.enum(['name', 'price', 'createdAt']).optional(),
  sortOrder: z.enum(['asc', 'desc']).optional(),
  page: z
    .string()
    .transform((val: string) => Number(val))
    .optional()
    .or(z.number().optional()),
  limit: z
    .string()
    .transform((val: string) => Number(val))
    .optional()
    .or(z.number().optional()),
});



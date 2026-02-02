import { NextFunction, Request, Response } from 'express';
import { AnyZodObject, ZodError } from 'zod';
import { BadRequestError } from '../errors/httpErrors';

type Location = 'body' | 'query' | 'params';

export const validateRequest =
  (schema: AnyZodObject, location: Location = 'body') =>
  (req: Request, _res: Response, next: NextFunction) => {
    try {
      const data =
        location === 'body'
          ? req.body
          : location === 'query'
          ? req.query
          : req.params;
      schema.parse(data);
      next();
    } catch (error: unknown) {
      if (error instanceof ZodError) {
        const message = error.errors.map((e) => e.message).join(', ');
        next(new BadRequestError(message));
      } else {
        next(error as Error);
      }
    }
  };



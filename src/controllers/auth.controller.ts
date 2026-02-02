import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { BadRequestError } from '../errors/httpErrors';

const DEMO_USER = {
  id: '1',
  email: 'demo@example.com',
  password: 'password123', // In real apps use hashed passwords & a database
};

export class AuthController {
  login = (req: Request, res: Response, next: NextFunction) => {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        throw new BadRequestError('Email and password are required');
      }

      if (email !== DEMO_USER.email || password !== DEMO_USER.password) {
        throw new BadRequestError('Invalid credentials');
      }

      const secret = process.env.JWT_SECRET || 'dev-secret';
      const expiresIn = '1h';

      const token = jwt.sign(
        { userId: DEMO_USER.id, email: DEMO_USER.email },
        secret,
        { expiresIn },
      );

      res.status(200).json({
        success: true,
        token,
        user: {
          id: DEMO_USER.id,
          email: DEMO_USER.email,
        },
      });
    } catch (error) {
      next(error);
    }
  };
}



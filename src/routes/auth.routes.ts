import { Application, Router } from 'express';
import { AuthController } from '../controllers/auth.controller';

const router = Router();
const controller = new AuthController();

export const registerAuthRoutes = (app: Application): void => {
  router.post('/login', controller.login);
  app.use('/api/auth', router);
};



import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';

import { registerProductRoutes } from './routes/product.routes';
import { registerAuthRoutes } from './routes/auth.routes';
import { errorMiddleware } from './middleware/error.middleware';
import { NotFoundError } from './errors/httpErrors';

class App {
  private app: Application;
  private readonly port: number | string;

  constructor(port: number | string = process.env.PORT || 8000) {
    dotenv.config();
    this.app = express();
    this.port = port;
    this.initializeMiddlewares();
    this.initializeRoutes();
    this.initializeErrorHandling();
  }

  private initializeMiddlewares(): void {
    this.app.use(express.json());
    this.app.use(express.urlencoded({ extended: true }));
    this.app.use(
      cors({
        origin: '*',
        methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
        allowedHeaders: ['Content-Type', 'Authorization'],
      }),
    );
    this.app.use(helmet());
    this.app.use(morgan('combined'));
  }

  private initializeRoutes(): void {
    // Health check
    this.app.get('/health', (_req: Request, res: Response) => {
      res.status(200).json({ status: 'ok' });
    });

    // Domain routes
    registerAuthRoutes(this.app);
    registerProductRoutes(this.app);

    // 404 handler for unmatched routes
    this.app.all('*', (req: Request) => {
      throw new NotFoundError(`Route ${req.method} ${req.originalUrl} not found`);
    });
  }

  private initializeErrorHandling(): void {
    this.app.use(errorMiddleware);
  }

  public startServer(): void {
    this.app.listen(this.port, () => {
      // eslint-disable-next-line no-console
      console.log(`Server is running on port ${this.port}`);
    });
  }

  public getServer(): Application {
    return this.app;
  }
}

export default App;
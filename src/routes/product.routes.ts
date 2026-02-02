import { Application, Router } from 'express';
import { ProductRepository } from '../repositories/product.repository';
import { ProductService } from '../services/product.service';
import { ProductController } from '../controllers/product.controller';
import { validateRequest } from '../middleware/validation.middleware';
import {
  createProductSchema,
  updateProductSchema,
  queryProductSchema,
} from '../validation/product.validation';
import { authMiddleware } from '../middleware/auth.middleware';

const router = Router();

const repository = new ProductRepository();
const service = new ProductService(repository);
const controller = new ProductController(service);

export const registerProductRoutes = (app: Application): void => {
  router.post(
    '/',
    authMiddleware,
    validateRequest(createProductSchema),
    controller.createProduct,
  );

  router.get(
    '/',
    authMiddleware,
    validateRequest(queryProductSchema, 'query'),
    controller.listProducts,
  );

  router.get('/:id', authMiddleware, controller.getProductById);

  router.put(
    '/:id',
    authMiddleware,
    validateRequest(updateProductSchema),
    controller.updateProduct,
  );

  router.delete('/:id', authMiddleware, controller.deleteProduct);

  app.use('/api/products', router);
};



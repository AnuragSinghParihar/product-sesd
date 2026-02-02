import { Request, Response, NextFunction } from 'express';
import { ProductService } from '../services/product.service';
import { ProductQuery } from '../models/product.model';

export class ProductController {
  constructor(private readonly service: ProductService) {}

  createProduct = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { name, description, price, category, inStock } = req.body;
      const product = await this.service.createProduct({
        name,
        description,
        price,
        category,
        inStock,
        createdAt: new Date(),
        updatedAt: new Date(),
        id: '',
      } as any);
      res.status(201).json({ success: true, data: product });
    } catch (error) {
      next(error);
    }
  };

  getProductById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const product = await this.service.getProductById(req.params.id);
      res.status(200).json({ success: true, data: product });
    } catch (error) {
      next(error);
    }
  };

  updateProduct = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const updated = await this.service.updateProduct(req.params.id, req.body);
      res.status(200).json({ success: true, data: updated });
    } catch (error) {
      next(error);
    }
  };

  deleteProduct = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await this.service.deleteProduct(req.params.id);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  };

  listProducts = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const query: ProductQuery = {
        search: req.query.search as string | undefined,
        category: req.query.category as string | undefined,
        minPrice: req.query.minPrice ? Number(req.query.minPrice) : undefined,
        maxPrice: req.query.maxPrice ? Number(req.query.maxPrice) : undefined,
        inStock:
          typeof req.query.inStock === 'string'
            ? req.query.inStock === 'true'
            : undefined,
        sortBy: (req.query.sortBy as any) || 'createdAt',
        sortOrder: (req.query.sortOrder as any) || 'desc',
        page: req.query.page ? Number(req.query.page) : 1,
        limit: req.query.limit ? Number(req.query.limit) : 10,
      };

      const result = await this.service.listProducts(query);
      res.status(200).json({ success: true, ...result });
    } catch (error) {
      next(error);
    }
  };
}



import { Product, ProductQuery } from '../models/product.model';
import { ProductRepository } from '../repositories/product.repository';

export class ProductService {
  constructor(private readonly repository: ProductRepository) {}

  createProduct(
    payload: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>,
  ): Promise<Product> {
    return this.repository.create(payload);
  }

  getProductById(id: string): Promise<Product> {
    return this.repository.findById(id);
  }

  updateProduct(
    id: string,
    payload: Partial<Omit<Product, 'id' | 'createdAt' | 'updatedAt'>>,
  ): Promise<Product> {
    return this.repository.update(id, payload);
  }

  deleteProduct(id: string): Promise<void> {
    return this.repository.delete(id);
  }

  listProducts(query: ProductQuery) {
    return this.repository.query(query);
  }
}



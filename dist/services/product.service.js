"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductService = void 0;
class ProductService {
    constructor(repository) {
        this.repository = repository;
    }
    createProduct(payload) {
        return this.repository.create(payload);
    }
    getProductById(id) {
        return this.repository.findById(id);
    }
    updateProduct(id, payload) {
        return this.repository.update(id, payload);
    }
    deleteProduct(id) {
        return this.repository.delete(id);
    }
    listProducts(query) {
        return this.repository.query(query);
    }
}
exports.ProductService = ProductService;

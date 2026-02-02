"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductRepository = void 0;
const httpErrors_1 = require("../errors/httpErrors");
const crypto_1 = require("crypto");
class ProductRepository {
    constructor() {
        // In-memory store for demo; swap with DB implementation in real production
        this.products = [];
    }
    async create(payload) {
        const product = {
            ...payload,
            id: (0, crypto_1.randomUUID)(),
            createdAt: new Date(),
            updatedAt: new Date(),
        };
        this.products.push(product);
        return product;
    }
    async findById(id) {
        const product = this.products.find((p) => p.id === id);
        if (!product) {
            throw new httpErrors_1.NotFoundError('Product not found');
        }
        return product;
    }
    async update(id, payload) {
        const index = this.products.findIndex((p) => p.id === id);
        if (index === -1) {
            throw new httpErrors_1.NotFoundError('Product not found');
        }
        const existing = this.products[index];
        const updated = {
            ...existing,
            ...payload,
            updatedAt: new Date(),
        };
        this.products[index] = updated;
        return updated;
    }
    async delete(id) {
        const index = this.products.findIndex((p) => p.id === id);
        if (index === -1) {
            throw new httpErrors_1.NotFoundError('Product not found');
        }
        this.products.splice(index, 1);
    }
    async query(query) {
        const { search, category, minPrice, maxPrice, inStock, sortBy = 'createdAt', sortOrder = 'desc', page = 1, limit = 10, } = query;
        let filtered = [...this.products];
        if (search) {
            const term = search.toLowerCase();
            filtered = filtered.filter((p) => p.name.toLowerCase().includes(term) ||
                (p.description && p.description.toLowerCase().includes(term)));
        }
        if (category) {
            filtered = filtered.filter((p) => p.category === category);
        }
        if (typeof inStock === 'boolean') {
            filtered = filtered.filter((p) => p.inStock === inStock);
        }
        if (typeof minPrice === 'number') {
            filtered = filtered.filter((p) => p.price >= minPrice);
        }
        if (typeof maxPrice === 'number') {
            filtered = filtered.filter((p) => p.price <= maxPrice);
        }
        // Sorting
        filtered.sort((a, b) => {
            const factor = sortOrder === 'asc' ? 1 : -1;
            if (sortBy === 'name') {
                return a.name.localeCompare(b.name) * factor;
            }
            if (sortBy === 'price') {
                return (a.price - b.price) * factor;
            }
            // createdAt
            return (a.createdAt.getTime() - b.createdAt.getTime()) * factor;
        });
        const total = filtered.length;
        const currentPage = page < 1 ? 1 : page;
        const pageSize = limit < 1 ? 10 : limit;
        const start = (currentPage - 1) * pageSize;
        const paginated = filtered.slice(start, start + pageSize);
        return {
            data: paginated,
            total,
            page: currentPage,
            limit: pageSize,
        };
    }
}
exports.ProductRepository = ProductRepository;

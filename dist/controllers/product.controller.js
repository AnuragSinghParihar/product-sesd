"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductController = void 0;
class ProductController {
    constructor(service) {
        this.service = service;
        this.createProduct = async (req, res, next) => {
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
                });
                res.status(201).json({ success: true, data: product });
            }
            catch (error) {
                next(error);
            }
        };
        this.getProductById = async (req, res, next) => {
            try {
                const product = await this.service.getProductById(req.params.id);
                res.status(200).json({ success: true, data: product });
            }
            catch (error) {
                next(error);
            }
        };
        this.updateProduct = async (req, res, next) => {
            try {
                const updated = await this.service.updateProduct(req.params.id, req.body);
                res.status(200).json({ success: true, data: updated });
            }
            catch (error) {
                next(error);
            }
        };
        this.deleteProduct = async (req, res, next) => {
            try {
                await this.service.deleteProduct(req.params.id);
                res.status(204).send();
            }
            catch (error) {
                next(error);
            }
        };
        this.listProducts = async (req, res, next) => {
            try {
                const query = {
                    search: req.query.search,
                    category: req.query.category,
                    minPrice: req.query.minPrice ? Number(req.query.minPrice) : undefined,
                    maxPrice: req.query.maxPrice ? Number(req.query.maxPrice) : undefined,
                    inStock: typeof req.query.inStock === 'string'
                        ? req.query.inStock === 'true'
                        : undefined,
                    sortBy: req.query.sortBy || 'createdAt',
                    sortOrder: req.query.sortOrder || 'desc',
                    page: req.query.page ? Number(req.query.page) : 1,
                    limit: req.query.limit ? Number(req.query.limit) : 10,
                };
                const result = await this.service.listProducts(query);
                res.status(200).json({ success: true, ...result });
            }
            catch (error) {
                next(error);
            }
        };
    }
}
exports.ProductController = ProductController;

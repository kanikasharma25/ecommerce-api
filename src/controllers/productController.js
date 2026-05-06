// src/controllers/productController.js

const productService = require('../services/productService');
const { STATUS_CODES } = require('../constants/statusCodes');

class ProductController {
    /**
     * POST /api/v1/products
     * Create a new product (Admin only).
     */
    async createProduct(req, res, next) {
        try {
            const productData = {
                ...req.body,
                createdBy: req.user.id,
            };
            const product = await productService.createProduct(productData);
            res.status(STATUS_CODES.CREATED).json({
                success: true,
                message: 'Product created successfully.',
                data: product,
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * GET /api/v1/products
     * List all products with optional filters.
     */
    async listProducts(req, res, next) {
        try {
            const filters = {
                category: req.query.category,
                isActive: req.query.isActive,
                search: req.query.search,
            };
            const products = await productService.listAllProducts(filters);
            res.status(STATUS_CODES.OK).json({
                success: true,
                count: products.length,
                data: products,
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * GET /api/v1/products/:id
     * Get a single product by ID.
     */
    async getProduct(req, res, next) {
        try {
            const product = await productService.getProductById(req.params.id);
            res.status(STATUS_CODES.OK).json({
                success: true,
                data: product,
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * PUT /api/v1/products/:id
     * Update a product (Admin only).
     */
    async updateProduct(req, res, next) {
        try {
            const product = await productService.updateProduct(
                req.params.id,
                req.body
            );
            res.status(STATUS_CODES.OK).json({
                success: true,
                message: 'Product updated successfully.',
                data: product,
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * DELETE /api/v1/products/:id
     * Delete a product (Admin only).
     */
    async deleteProduct(req, res, next) {
        try {
            const result = await productService.deleteProduct(req.params.id);
            res.status(STATUS_CODES.OK).json({
                success: true,
                message: result.message,
            });
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new ProductController();

// src/services/productService.js

const Product = require('../models/Product');

class ProductService {
    /**
     * Create a new product.
     * @param {Object} productData - Product fields
     * @returns {Object} The created product
     */
    async createProduct(productData) {
        const newProduct = new Product(productData);
        await newProduct.save();
        return newProduct;
    }

    /**
     * Get a product by ID.
     * @param {string} productId
     * @returns {Object} The product document
     */
    async getProductById(productId) {
        const product = await Product.findById(productId);
        if (!product) {
            throw new Error('Product not found.');
        }
        return product;
    }

    /**
     * Update a product by ID.
     * @param {string} productId
     * @param {Object} updatedData - Fields to update
     * @returns {Object} The updated product
     */
    async updateProduct(productId, updatedData) {
        const product = await Product.findById(productId);
        if (!product) {
            throw new Error('Product not found.');
        }

        Object.assign(product, updatedData);
        await product.save();

        return product;
    }

    /**
     * Delete a product by ID.
     * @param {string} productId
     * @returns {Object} Success message
     */
    async deleteProduct(productId) {
        const product = await Product.findById(productId);
        if (!product) {
            throw new Error('Product not found.');
        }

        await product.deleteOne();
        return { message: 'Product deleted successfully.' };
    }

    /**
     * List all products with optional filters.
     * @param {Object} filters - Query filters (category, isActive, search)
     * @returns {Array} List of products
     */
    async listAllProducts(filters = {}) {
        const query = {};

        if (filters.category) {
            query.category = filters.category;
        }

        if (filters.isActive !== undefined) {
            query.isActive = filters.isActive;
        }

        if (filters.search) {
            query.$text = { $search: filters.search };
        }

        return await Product.find(query).populate('createdBy', 'name email');
    }
}

module.exports = new ProductService();

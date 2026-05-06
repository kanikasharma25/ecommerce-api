// src/routes/productRoutes.js

const express = require('express');
const productController = require('../controllers/productController');
const { authenticate, authorize } = require('../middlewares/authMiddleware');
const validate = require('../middlewares/validate');
const {
    createProductValidation,
    updateProductValidation,
} = require('../validations/productValidation');
const { USER_ROLES } = require('../constants/roles');

const router = express.Router();

// Public routes
router.get('/', productController.listProducts);
router.get('/:id', productController.getProduct);

// Admin-only routes
router.post(
    '/',
    authenticate,
    authorize(USER_ROLES.ADMIN),
    validate(createProductValidation),
    productController.createProduct
);
router.put(
    '/:id',
    authenticate,
    authorize(USER_ROLES.ADMIN),
    validate(updateProductValidation),
    productController.updateProduct
);
router.delete(
    '/:id',
    authenticate,
    authorize(USER_ROLES.ADMIN),
    productController.deleteProduct
);

module.exports = router;

// src/routes/userRoutes.js

const express = require('express');
const userController = require('../controllers/userController');
const { authenticate, authorize } = require('../middlewares/authMiddleware');
const validate = require('../middlewares/validate');
const {
    registerValidation,
    loginValidation,
    updateProfileValidation,
    resetPasswordValidation,
} = require('../validations/userValidation');
const { USER_ROLES } = require('../constants/roles');

const router = express.Router();

// Public routes
router.post('/register', validate(registerValidation), userController.register);
router.post('/login', validate(loginValidation), userController.login);

// Protected routes (authenticated users)
router.get('/profile', authenticate, userController.getProfile);
router.put(
    '/profile',
    authenticate,
    validate(updateProfileValidation),
    userController.updateProfile
);
router.post(
    '/reset-password',
    authenticate,
    validate(resetPasswordValidation),
    userController.resetPassword
);

// Admin routes
router.get(
    '/',
    authenticate,
    authorize(USER_ROLES.ADMIN),
    userController.listUsers
);
router.delete(
    '/:id',
    authenticate,
    authorize(USER_ROLES.ADMIN),
    userController.deleteUser
);

module.exports = router;

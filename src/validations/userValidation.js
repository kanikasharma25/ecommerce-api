// src/validations/userValidation.js

const Joi = require('joi');

const registerValidation = Joi.object({
    name: Joi.string().min(2).max(50).required().messages({
        'string.min': 'Name must be at least 2 characters',
        'string.max': 'Name must be at most 50 characters',
        'any.required': 'Name is required',
    }),
    email: Joi.string().email().required().messages({
        'string.email': 'Please provide a valid email address',
        'any.required': 'Email is required',
    }),
    password: Joi.string().min(6).max(128).required().messages({
        'string.min': 'Password must be at least 6 characters',
        'any.required': 'Password is required',
    }),
});

const loginValidation = Joi.object({
    email: Joi.string().email().required().messages({
        'string.email': 'Please provide a valid email address',
        'any.required': 'Email is required',
    }),
    password: Joi.string().required().messages({
        'any.required': 'Password is required',
    }),
});

const updateProfileValidation = Joi.object({
    name: Joi.string().min(2).max(50).messages({
        'string.min': 'Name must be at least 2 characters',
        'string.max': 'Name must be at most 50 characters',
    }),
    email: Joi.string().email().messages({
        'string.email': 'Please provide a valid email address',
    }),
}).min(1).messages({
    'object.min': 'At least one field must be provided for update',
});

const resetPasswordValidation = Joi.object({
    newPassword: Joi.string().min(6).max(128).required().messages({
        'string.min': 'Password must be at least 6 characters',
        'any.required': 'New password is required',
    }),
});

module.exports = {
    registerValidation,
    loginValidation,
    updateProfileValidation,
    resetPasswordValidation,
};

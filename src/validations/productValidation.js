// src/validations/productValidation.js

const Joi = require('joi');

const createProductValidation = Joi.object({
    name: Joi.string().max(200).required().messages({
        'string.max': 'Product name must be at most 200 characters',
        'any.required': 'Product name is required',
    }),
    description: Joi.string().max(2000).required().messages({
        'string.max': 'Description must be at most 2000 characters',
        'any.required': 'Product description is required',
    }),
    price: Joi.number().min(0).required().messages({
        'number.min': 'Price cannot be negative',
        'any.required': 'Price is required',
    }),
    category: Joi.string().required().messages({
        'any.required': 'Category is required',
    }),
    stock: Joi.number().integer().min(0).default(0).messages({
        'number.min': 'Stock cannot be negative',
        'number.integer': 'Stock must be a whole number',
    }),
    images: Joi.array().items(Joi.string().uri()).default([]),
    isActive: Joi.boolean().default(true),
});

const updateProductValidation = Joi.object({
    name: Joi.string().max(200).messages({
        'string.max': 'Product name must be at most 200 characters',
    }),
    description: Joi.string().max(2000).messages({
        'string.max': 'Description must be at most 2000 characters',
    }),
    price: Joi.number().min(0).messages({
        'number.min': 'Price cannot be negative',
    }),
    category: Joi.string(),
    stock: Joi.number().integer().min(0).messages({
        'number.min': 'Stock cannot be negative',
        'number.integer': 'Stock must be a whole number',
    }),
    images: Joi.array().items(Joi.string().uri()),
    isActive: Joi.boolean(),
}).min(1).messages({
    'object.min': 'At least one field must be provided for update',
});

module.exports = {
    createProductValidation,
    updateProductValidation,
};

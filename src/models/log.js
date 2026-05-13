// src/models/Product.js

const mongoose = require('mongoose');

const logSchema = new mongoose.Schema(
    {
        level: {
            type: String,
            required: [true, 'Level is required'],
            trim: true,
        },
        message: {
            type: String,
            required: [true, 'Message is required'],
            trim: true,
        },
        timeStamp: {
            type: Date,
            required: [true, 'Timestamp is required'],
        }
    },
    {
        timestamps: true,
    }
);


const Log = mongoose.model('Log', logSchema);

module.exports = Log;

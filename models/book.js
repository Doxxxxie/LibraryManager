const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    isbn: {
        type: String,
        required: true,
        unique: true
    },
    authors: [{
        type: mongoose.Schema.Types.ObjectId,
    }],
    status: {
        type: String, enum: ['in', 'out'], default: 'in'        
    },
    borrowedBy: {
        type: mongoose.Schema.Types.ObjectId,
    },
    issuedBy: {
        type: mongoose.Schema.Types.ObjectId,
    }
}, { timestamps: true });

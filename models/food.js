const mongoose = require('mongoose');

const foodSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    desc: {
        type: String
    },
    quantity: {
        type: Number
    },
    area: {
        type: String
    }
});

// Model creation
const Food = mongoose.model('Food', foodSchema);

module.exports = Food;
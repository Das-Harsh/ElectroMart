const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: String,
    price: Number,
    category: String,
    description: String,
    image: String,
    amazonLink: String
});

module.exports = mongoose.model('Product', productSchema);
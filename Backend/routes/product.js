const router = require('express').Router();
const Product = require('../models/Product');
const verify = require('../middleware/auth');

// GET ALL PRODUCTS
router.get('/products', async (req, res) => {
    try {
        const { category, search } = req.query;

        let query = {};
        if (category) query.category = category;
        if (search) query.name = { $regex: search, $options: 'i' };

        const products = await Product.find(query);
        res.json(products);
    } catch (err) {
        res.status(500).json(err);
    }
});

// ADD PRODUCT (ADMIN ONLY)
router.post('/admin/products', verify, async (req, res) => {
    try {
        if (!req.user.isAdmin)
            return res.status(403).json("Only admin can add products");

        const product = await Product.create(req.body);
        res.json(product);
    } catch (err) {
        res.status(500).json(err);
    }
});

module.exports = router;
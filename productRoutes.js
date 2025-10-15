const express = require('express');
const router = express.Router();
const product = require('../models/Product');

// GET /api/products - Get all products
router.get("/", async (req, res) => {
    try {
        const product = await product.find();
        res.json(product)
    } catch (error) {
        res.status(500).json({ message: error.message})
    }
});

// POST /api/products - Create a new product
router.post("/", async (req, res) => {
    const { id, name, description, price, category, inStock} = req.body;

    try {
        const product = new product({ id, name, description, price, cayegory, inStock});
        const saved = await product.save();
        res.status(201).json(saved);
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
});

router.put("/:id", async (req, res) => {
    try {
        const product = await product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
    } catch (error) {
        res.status(400).json({ message: error.message});
    }
});

router.delete("/:id", async (req, res) => {
    try {
        await product.findByIdAndDelete(
            req.params.id
        );
        res.json({ message: error.message});
    } catch (error) {
        res.status(500).json({ message: error.message});
    }
});

// GET /api/products/:id - Get a specific product
router.put("/:id", async (req, res) => {
    try {
        const product = await product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
    } catch (error) {
        res.status(400).json({ message: error.message});
    }
});

// DELETE /api/products/:id - Delete a product
router.delete("/:id", async (req, res) => {
    try {
        await product.findByIdAndDelete(
            req.params.id
        );
        res.json({ message: error.message});
    } catch (error) {
        res.status(500).json({ message: error.message});
    }
});


module.exports = router;

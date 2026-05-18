const Product = require("../models/Product");

const sampleProducts = [
    {
        title: "Wireless Mouse",
        description: "Gaming Mouse",
        price: 999,
        image: "https://images.unsplash.com/photo-1527814050087-3793815479db",
        category: "Electronics",
        stock: 10,
    },

    {
        title: "Keyboard",
        description: "Mechanical Keyboard",
        price: 1999,
        image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae",
        category: "Electronics",
        stock: 5,
    },

    {
        title: "Headphones",
        description: "Wireless Headphones",
        price: 2999,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
        category: "Electronics",
        stock: 7,
    },
];

const addProduct = async (req, res) => {

    try {

        const product = await Product.create(req.body);

        res.status(201).json(product);

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });
    }
};

const getProducts = async (req, res) => {

    try {

        let products = await Product.find();

        if(products.length === 0){

            await Product.insertMany(sampleProducts);

            products = await Product.find();
        }

        res.status(200).json(products);

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });
    }
};

module.exports = {
    addProduct,
    getProducts,
};
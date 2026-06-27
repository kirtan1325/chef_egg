const Product = require('../models/Product');

// @desc    Get all products with filters
// @route   GET /api/products
// @access  Public
const getProducts = async (req, res) => {
  try {
    const { category, search, spiceLevel, vegNonVeg, sort } = req.query;
    let query = {};

    if (category) {
      query.category = category;
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { tags: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    if (spiceLevel) {
      query.spiceLevel = parseInt(spiceLevel);
    }

    if (vegNonVeg) {
      query.vegNonVeg = vegNonVeg;
    }

    let productsQuery = Product.find(query);

    // Sorting
    if (sort) {
      if (sort === 'price_asc') {
        productsQuery = productsQuery.sort({ price: 1 });
      } else if (sort === 'price_desc') {
        productsQuery = productsQuery.sort({ price: -1 });
      } else if (sort === 'rating') {
        productsQuery = productsQuery.sort({ rating: -1 });
      } else if (sort === 'popular') {
        productsQuery = productsQuery.sort({ numReviews: -1 });
      }
    } else {
      productsQuery = productsQuery.sort({ createdAt: -1 });
    }

    const products = await productsQuery;
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get product by ID
// @route   GET /api/products/:id
// @access  Public
const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get product by slug
// @route   GET /api/products/slug/:slug
// @access  Public
const getProductBySlug = async (req, res) => {
  try {
    const product = await Product.findOne({ slug: req.params.slug });
    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get AI / smart recommendations
// @route   GET /api/products/recommendations
// @access  Public
const getRecommendations = async (req, res) => {
  try {
    const products = await Product.find({});
    
    // Simple rule-based AI recommendation engine:
    // 1. Time-of-day matching
    // 2. High rating & Chef recommendation combo
    const hour = new Date().getHours();
    let recommended = [];

    if (hour >= 6 && hour < 12) {
      // Breakfast recommendations (Add-ons, plain eggs, rice)
      recommended = products.filter(p => 
        p.category === 'Add-ons' || 
        p.slug.includes('buns') || 
        p.slug.includes('salad') ||
        p.price < 200
      ).slice(0, 4);
    } else if (hour >= 18 || hour < 2) {
      // Late night / Dinner heavy dishes (Chef Specials, Biryani)
      recommended = products.filter(p => 
        p.category === 'Chef Egg Special' || 
        p.category === 'Rice'
      ).slice(0, 4);
    } else {
      // General recommendations based on rating
      recommended = products.sort((a, b) => b.rating - a.rating).slice(0, 4);
    }

    // Best Sellers (most reviewed)
    const bestSellers = products.sort((a, b) => b.numReviews - a.numReviews).slice(0, 4);

    res.json({
      recommended,
      bestSellers,
      trending: products.filter(p => p.isChefRecommended).slice(0, 4)
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create product
// @route   POST /api/products
// @access  Private/Admin
const createProduct = async (req, res) => {
  const {
    name,
    description,
    price,
    category,
    ingredients,
    preparationTime,
    calories,
    protein,
    spiceLevel,
    vegNonVeg,
    isChefRecommended,
    bestPairing,
    imagePrompt,
    stock,
    slug
  } = req.body;

  try {
    const productExists = await Product.findOne({ slug });
    if (productExists) {
      return res.status(400).json({ message: 'Product with this slug already exists' });
    }

    const product = new Product({
      name,
      description,
      price,
      category,
      ingredients: ingredients || [],
      preparationTime,
      calories,
      protein,
      spiceLevel,
      vegNonVeg,
      isChefRecommended: isChefRecommended || false,
      bestPairing,
      imagePrompt,
      imageUrl: `/images/products/${slug}.jpg`,
      stock: stock || 50,
      slug
    });

    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update product
// @route   PUT /api/products/:id
// @access  Private/Admin
const updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (product) {
      product.name = req.body.name || product.name;
      product.description = req.body.description || product.description;
      product.price = req.body.price ?? product.price;
      product.category = req.body.category || product.category;
      product.ingredients = req.body.ingredients || product.ingredients;
      product.preparationTime = req.body.preparationTime ?? product.preparationTime;
      product.calories = req.body.calories ?? product.calories;
      product.protein = req.body.protein ?? product.protein;
      product.spiceLevel = req.body.spiceLevel ?? product.spiceLevel;
      product.vegNonVeg = req.body.vegNonVeg || product.vegNonVeg;
      product.isChefRecommended = req.body.isChefRecommended ?? product.isChefRecommended;
      product.bestPairing = req.body.bestPairing ?? product.bestPairing;
      product.stock = req.body.stock ?? product.stock;
      product.inStock = product.stock > 0;

      const updatedProduct = await product.save();
      res.json(updatedProduct);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete product
// @route   DELETE /api/products/:id
// @access  Private/Admin
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (product) {
      await Product.findByIdAndDelete(req.params.id);
      res.json({ message: 'Product removed' });
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getProducts,
  getProductById,
  getProductBySlug,
  getRecommendations,
  createProduct,
  updateProduct,
  deleteProduct
};

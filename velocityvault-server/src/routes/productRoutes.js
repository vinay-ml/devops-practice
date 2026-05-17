const express = require('express');
const productController = require('../controllers/productController');
const asyncHandler = require('../utils/asyncHandler');

const router = express.Router();

router.get('/', asyncHandler(productController.getProducts));

module.exports = router;

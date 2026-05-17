const productModel = require('../models/productModel');

async function getProducts() {
  return productModel.findAllProducts();
}

module.exports = {
  getProducts,
};

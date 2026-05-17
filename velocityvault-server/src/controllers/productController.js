const productService = require('../services/productService');

async function getProducts(req, res) {
  const products = await productService.getProducts();
  res.json({
    data: products,
  });
}

module.exports = {
  getProducts,
};

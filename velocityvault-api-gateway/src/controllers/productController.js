const productServiceClient = require('../services/productServiceClient');
const sendJson = require('../utils/sendJson');

async function getProducts(req, res) {
  try {
    const products = await productServiceClient.getProducts();
    sendJson(req, res, 200, products);
  } catch (error) {
    console.error({
      code: error.code || 'PRODUCTS_GATEWAY_ERROR',
      message: error.message,
      path: req.url,
    });

    sendJson(req, res, error.statusCode || 502, {
      error: {
        code: error.code || 'PRODUCTS_GATEWAY_ERROR',
        message: error.isOperational ? error.message : 'Unable to load products',
      },
    });
  }
}

module.exports = {
  getProducts,
};

const productController = require('../controllers/productController');
const AppError = require('../utils/AppError');
const sendJson = require('../utils/sendJson');

async function routeRequest(req, res) {
  const { pathname } = new URL(req.url, `http://${req.headers.host}`);

  if (req.method === 'OPTIONS') {
    sendJson(req, res, 204);
    return;
  }

  if (req.method === 'GET' && pathname === '/') {
    sendJson(req, res, 200, {
      message: 'API gateway is running',
    });
    return;
  }

  if (req.method === 'GET' && pathname === '/health') {
    sendJson(req, res, 200, {
      service: 'velocityvault-api-gateway',
      status: 'ok',
    });
    return;
  }

  if (req.method === 'GET' && pathname === '/api/products') {
    await productController.getProducts(req, res);
    return;
  }

  throw new AppError('Route not found', 404, 'ROUTE_NOT_FOUND');
}

module.exports = routeRequest;

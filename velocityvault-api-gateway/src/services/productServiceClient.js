const env = require('../config/env');
const AppError = require('../utils/AppError');

async function parseJson(response) {
  try {
    return await response.json();
  } catch (error) {
    throw new AppError('Product service returned invalid JSON', 502, 'INVALID_UPSTREAM_RESPONSE');
  }
}

async function getProducts() {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), env.requestTimeoutMs);

  try {
    const response = await fetch(`${env.productServiceUrl}/products`, {
      signal: controller.signal,
    });
    const body = await parseJson(response);

    if (!response.ok) {
      throw new AppError(
        body.error?.message || 'Product service request failed',
        response.status,
        body.error?.code || 'UPSTREAM_SERVICE_ERROR'
      );
    }

    return body.data;
  } catch (error) {
    if (error.name === 'AbortError') {
      throw new AppError('Product service request timed out', 504, 'UPSTREAM_TIMEOUT');
    }

    if (error.isOperational) {
      throw error;
    }

    throw new AppError('Product service is unavailable', 502, 'UPSTREAM_UNAVAILABLE');
  } finally {
    clearTimeout(timeout);
  }
}

module.exports = {
  getProducts,
};

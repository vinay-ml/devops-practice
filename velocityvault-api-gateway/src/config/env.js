require('dotenv').config();

function parseOrigins(value) {
  return value
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);
}

function getClientOrigins() {
  const separateOrigins = [
    process.env.CLIENT_ORIGIN_1,
    process.env.CLIENT_ORIGIN_2,
    process.env.CLIENT_ORIGIN_3,
  ].filter(Boolean);

  if (separateOrigins.length > 0) {
    return separateOrigins;
  }

  return parseOrigins(
    process.env.CLIENT_ORIGINS || process.env.CLIENT_ORIGIN || 'http://localhost:3000'
  );
}

const env = {
  port: process.env.PORT || 4000,
  productServiceUrl: process.env.PRODUCT_SERVICE_URL || 'http://localhost:5001',
  clientOrigins: getClientOrigins(),
  requestTimeoutMs: Number(process.env.REQUEST_TIMEOUT_MS || 5000),
};

module.exports = env;

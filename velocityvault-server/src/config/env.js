require('dotenv').config();

function parseOrigins(value) {
  return value
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);
}

function getAllowedOrigins() {
  const separateOrigins = [process.env.API_GATEWAY_ORIGIN, process.env.CLIENT_ORIGIN].filter(
    Boolean
  );

  if (separateOrigins.length > 0) {
    return separateOrigins;
  }

  return parseOrigins(process.env.CLIENT_ORIGINS || 'http://localhost:4000');
}

const env = {
  port: process.env.PORT || 5001,
  clientOrigins: getAllowedOrigins(),
  db: {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'ecommerce',
  },
};

module.exports = env;

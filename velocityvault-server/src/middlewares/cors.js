const env = require('../config/env');

function getAllowedOrigin(req) {
  const origin = req.headers.origin;

  if (env.clientOrigins.includes('*')) {
    return '*';
  }

  if (origin && env.clientOrigins.includes(origin)) {
    return origin;
  }

  return env.clientOrigins[0];
}

function cors(req, res, next) {
  res.setHeader('Access-Control-Allow-Origin', getAllowedOrigin(req));
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Vary', 'Origin');

  if (req.method === 'OPTIONS') {
    res.sendStatus(204);
    return;
  }

  next();
}

module.exports = cors;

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

function sendJson(req, res, statusCode, data) {
  res.writeHead(statusCode, {
    'Access-Control-Allow-Origin': getAllowedOrigin(req),
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    Vary: 'Origin',
    'Content-Type': 'application/json',
  });

  if (statusCode === 204) {
    res.end();
    return;
  }

  res.end(JSON.stringify(data));
}

module.exports = sendJson;

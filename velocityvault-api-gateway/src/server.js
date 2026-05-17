const http = require('http');
const env = require('./config/env');
const routeRequest = require('./routes');
const sendJson = require('./utils/sendJson');

function handleStartupError(error) {
  if (error.code === 'EADDRINUSE') {
    console.error(
      `API gateway port ${env.port} is already in use. Stop the existing process or set a different PORT in .env.`
    );
    process.exit(1);
  }

  console.error('API gateway failed to start:', error.message);
  process.exit(1);
}

const server = http.createServer(async (req, res) => {
  try {
    await routeRequest(req, res);
  } catch (error) {
    console.error({
      code: error.code || 'GATEWAY_INTERNAL_ERROR',
      message: error.message,
      path: req.url,
      stack: error.stack,
    });

    sendJson(req, res, error.statusCode || 500, {
      error: {
        code: error.code || 'GATEWAY_INTERNAL_ERROR',
        message: error.isOperational ? error.message : 'Internal gateway error',
      },
    });
  }
});

server.listen(env.port, () => {
  console.log(`API gateway running on http://localhost:${env.port}`);
});

server.on('error', handleStartupError);

process.on('SIGINT', () => {
  server.close(() => {
    process.exit(0);
  });
});

process.on('SIGTERM', () => {
  server.close(() => {
    process.exit(0);
  });
});

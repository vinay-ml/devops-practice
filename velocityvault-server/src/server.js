const app = require('./app');
const env = require('./config/env');

function handleStartupError(error) {
  if (error.code === 'EADDRINUSE') {
    console.error(
      `Product service port ${env.port} is already in use. Stop the existing process or set a different PORT in .env.`
    );
    process.exit(1);
  }

  console.error('Product service failed to start:', error.message);
  process.exit(1);
}

const server = app.listen(env.port, () => {
  console.log(`Product service running on http://localhost:${env.port}`);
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

const express = require('express');
const productRoutes = require('./routes/productRoutes');
const cors = require('./middlewares/cors');
const errorHandler = require('./middlewares/errorHandler');
const AppError = require('./utils/AppError');

const app = express();

app.use(cors);
app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'Product service is running',
  });
});

app.get('/health', (req, res) => {
  res.json({
    service: 'velocityvault-server',
    status: 'ok',
  });
});

app.use('/products', productRoutes);

app.use((req, res, next) => {
  next(new AppError('Route not found', 404, 'ROUTE_NOT_FOUND'));
});

app.use(errorHandler);

module.exports = app;

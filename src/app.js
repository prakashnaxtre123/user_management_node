const express = require('express');
const connectDB = require('./config/db');
const userRoutes = require('./routes/user.routes');
const errorMiddleware = require('./middlewares/error.middleware');
const loggerMiddleware = require('./middlewares/logger.middleware');

const app = express();

connectDB();

app.use(express.json());

app.use(loggerMiddleware);

app.use('/api/users', userRoutes);

app.use(errorMiddleware);

module.exports = app;

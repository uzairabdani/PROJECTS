const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const resourceRoutes = require('./routes/resourceRoutes');
const errorHandler = require('./middleware/errorHandler');
const notFoundHandler = require('./middleware/notFoundHandler');

dotenv.config();
connectDB();

const app = express();

app.use(express.json());

app.use('/api/resources', resourceRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
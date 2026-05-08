import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { errorHandler } from './middlewares/error.middleware.js';

// Route imports
import authRoutes from './api/auth/auth.routes.js';

const app = express();

// Security Middlewares
app.use(helmet());
app.use(cors());

// Body parser
app.use(express.json());

// Dev logging middleware
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// Mount Routers
app.use('/api/v1/auth', authRoutes);

// Base route
app.get('/api/v1/health', (req, res) => {
  res
    .status(200)
    .json({ status: 'success', message: 'API is running perfectly!' });
});

// Global Error Handler (must be the last middleware)
app.use(errorHandler);

export default app;

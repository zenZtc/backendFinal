import express from 'express';
import cors from 'cors';
import connectDB from './config/mognoose.js';
import routes from './routes/index.js'; // Add .js if it's a file
import { notFound, errorHandler } from './middleware/errorMiddleware.js';
import settings from './config/settings.js';

// Connect to DB
connectDB(settings.MONGODB_URI);

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// Main API routes
app.use('/api', routes);

// Error handlers
app.use(notFound);
app.use(errorHandler);

const PORT = settings.PORT || 4000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
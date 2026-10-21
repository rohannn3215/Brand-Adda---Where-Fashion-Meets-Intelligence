const app = require('./src/app');
const connectDB = require('./src/config/db');
const seedDatabase = require('./src/seed/seedData');
const env = require('./src/config/env');
const logger = require('./src/utils/logger');

const PORT = env.PORT || 5000;

// Connect Database & Start Server
connectDB().then(async () => {
  try {
    await seedDatabase();
  } catch (seedErr) {
    logger.error('Auto seed warning: ' + seedErr.message);
  }

  app.listen(PORT, () => {
    logger.info(`[Server] Brand Adda Backend running on port ${PORT} in ${env.NODE_ENV} mode`);
    logger.info(`[Server] Health check: http://localhost:${PORT}/health`);
  });
}).catch(err => {
  logger.error('Failed to start server:', err.message);
});

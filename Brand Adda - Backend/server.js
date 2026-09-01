const app = require('./src/app');
const connectDB = require('./src/config/db');
const env = require('./src/config/env');
const logger = require('./src/utils/logger');

const PORT = env.PORT || 5000;

// Connect Database & Start Server
connectDB().then(() => {
  app.listen(PORT, () => {
    logger.info(`[Server] Brand Adda Master Backend running on port ${PORT} in ${env.NODE_ENV} mode`);
    logger.info(`[Server] AI Endpoint ready: http://localhost:${PORT}/api/ai/fashion-stylist`);
  });
}).catch(err => {
  logger.error('Failed to start server:', err.message);
});

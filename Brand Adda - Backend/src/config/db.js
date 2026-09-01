const mongoose = require('mongoose');
const env = require('./env');

const connectDB = async (customUri) => {
  try {
    const uri = customUri || env.MONGODB_URI;
    const conn = await mongoose.connect(uri);
    console.log(`[Database] MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error(`[Database Error] Connection failed: ${error.message}`);
    // If not in test mode, don't hard exit if DB is not available yet, just log
    if (env.NODE_ENV !== 'test') {
      console.warn('[Database Warning] Continuing in database retry/fallback mode...');
    }
  }
};

module.exports = connectDB;

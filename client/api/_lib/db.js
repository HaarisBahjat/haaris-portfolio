const mongoose = require('mongoose');

let cached = global.mongooseConnection;

const connectDB = async () => {
  if (cached) {
    return cached;
  }

  const connString = process.env.MONGODB_URI;

  if (!connString) {
    throw new Error('MONGODB_URI is not set');
  }

  cached = await mongoose.connect(connString);
  global.mongooseConnection = cached;
  return cached;
};

module.exports = connectDB;
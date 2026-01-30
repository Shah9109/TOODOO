const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

const connectDB = async () => {
  try {
    const dbName = 'mern-todo-dummy';
    const mongoURI = process.env.MONGO_URI || `mongodb://localhost:27017/${dbName}`;
    
    // Try connecting to the provided URI or localhost
    const conn = await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 5000, // Fail fast if local DB isn't running
    });
    
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    return { isInMemory: false };
  } catch (error) {
    console.log('⚠️  Failed to connect to local/provided MongoDB.');
    console.log('🚀 Starting in-memory MongoDB for demonstration purposes...');
    
    try {
      const mongod = await MongoMemoryServer.create();
      const uri = mongod.getUri();
      
      const conn = await mongoose.connect(uri);
      console.log(`MongoDB Connected (In-Memory): ${conn.connection.host}`);
      
      // Seed data if in-memory
      console.log('ℹ️  Using In-Memory DB. Data will be lost on restart.');
      return { isInMemory: true };
    } catch (err) {
      console.error(`Error: ${err.message}`);
      process.exit(1);
    }
  }
};

module.exports = connectDB;

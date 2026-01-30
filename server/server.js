require('dotenv').config();
const app = require('./src/app');
const connectDB = require('./src/config/db');
const { importData } = require('./seeder');

const PORT = process.env.PORT || 5000;

// Connect to Database
const startServer = async () => {
  const { isInMemory } = await connectDB();

  if (isInMemory) {
    console.log('🌱 Seeding In-Memory Database...');
    await importData(false);
  }

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();

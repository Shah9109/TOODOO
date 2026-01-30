const mongoose = require('mongoose');
const dotenv = require('dotenv');
const { faker } = require('@faker-js/faker');
const User = require('./src/models/User');
const Todo = require('./src/models/Todo');
const connectDB = require('./src/config/db');

dotenv.config();

const importData = async (exit = true) => {
  try {
    await Todo.deleteMany();
    await User.deleteMany();

    const createdUsers = [];

    // Create 3 Users
    for (let i = 0; i < 3; i++) {
      const user = await User.create({
        name: faker.person.fullName(),
        email: faker.internet.email(),
        password: 'password123', // Will be hashed by pre-save hook
      });
      createdUsers.push(user);
    }

    // Create dummy user for testing
    const testUser = await User.create({
      name: 'Test User',
      email: 'test@example.com',
      password: 'password123',
    });
    createdUsers.push(testUser);

    console.log('Users Imported!');

    // Create Todos for each user
    const todos = [];

    for (const user of createdUsers) {
      for (let i = 0; i < 10; i++) {
        todos.push({
          user: user._id,
          title: faker.lorem.sentence(3),
          description: faker.lorem.paragraph(),
          status: faker.helpers.arrayElement(['pending', 'completed']),
          priority: faker.helpers.arrayElement(['low', 'medium', 'high']),
          dueDate: faker.date.future(),
          tags: [faker.word.sample(), faker.word.sample()],
        });
      }
    }

    await Todo.insertMany(todos);

    console.log('Data Imported!');
    if (exit) process.exit();
  } catch (error) {
    console.error(`${error}`);
    if (exit) process.exit(1);
    throw error;
  }
};

const destroyData = async (exit = true) => {
  try {
    await Todo.deleteMany();
    await User.deleteMany();

    console.log('Data Destroyed!');
    if (exit) process.exit();
  } catch (error) {
    console.error(`${error}`);
    if (exit) process.exit(1);
    throw error;
  }
};

if (require.main === module) {
  const runSeeder = async () => {
    await connectDB();
    
    if (process.argv[2] === '-d') {
      await destroyData();
    } else {
      await importData();
    }
  };

  runSeeder();
}

module.exports = { importData, destroyData };

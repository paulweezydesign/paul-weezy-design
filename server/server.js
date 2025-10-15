// Load environment variables
require("dotenv").config();
const mongoose = require("mongoose");
const express = require("express");
const session = require("express-session");
const MongoStore = require('connect-mongo');
const basicRoutes = require("./routes/index");
const authRoutes = require("./routes/authRoutes");
const agentRoutes = require("./routes/agentRoutes");
const { connectDB } = require("./config/database");
const cors = require("cors");

if (!process.env.DATABASE_URL) {
  console.error("Error: DATABASE_URL variables in .env missing.");
  process.exit(-1);
}

const app = express();
const port = process.env.PORT || 3001; // Changed from 3000 to 3001
// Pretty-print JSON responses
app.enable('json spaces');
// We want to be consistent with URL paths, so we enable strict routing
app.enable('strict routing');

app.use(cors({}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Database connection
connectDB();

// Add these lines at the beginning of the file (after existing requires)
const User = require('./models/User');
const userService = require('./services/userService');
const { hashPassword } = require('./utils/password');

// Add this function to create a test user if it doesn't exist
// Add this block after the database connection but before defining routes
// (around line 24, after connectDB())
// Create a test user if it doesn't exist
const createTestUser = async () => {
  try {
    const existingUser = await userService.getByEmail('test@example.com');
    if (!existingUser) {
      console.log('Creating test user...');
      await userService.createUser({
        email: 'test@example.com',
        password: 'password123',
        name: 'Test User'
      });
      console.log('Test user created successfully');
    } else {
      console.log('Test user already exists');
    }
  } catch (error) {
    console.error('Error creating test user:', error);
  }
};

// Call the function after connecting to the database
mongoose.connection.once('open', () => {
  console.log('MongoDB Connected:', mongoose.connection.host);
  createTestUser();
});

app.on("error", (error) => {
  console.error(`Server error: ${error.message}`);
  console.error(error.stack);
});

// Basic Routes
app.use(basicRoutes);
// Authentication Routes
app.use('/api/auth', authRoutes);
// Agent Routes
app.use('/api/agents', agentRoutes);

// If no routes handled the request, it's a 404
app.use((req, res, next) => {
  res.status(404).send("Page not found.");
});

// Error handling
app.use((err, req, res, next) => {
  console.error(`Unhandled application error: ${err.message}`);
  console.error(err.stack);
  res.status(500).send("There was an error serving your request.");
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
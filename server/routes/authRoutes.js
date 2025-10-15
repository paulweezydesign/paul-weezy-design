const express = require('express');
const router = express.Router();
const userService = require('../services/userService');
const { hashPassword, validatePassword } = require('../utils/password');
const { generateAccessToken, generateRefreshToken } = require('../utils/auth');

// Register route
router.post('/register', async (req, res) => {
  try {
    console.log('Registration attempt with data:', { email: req.body.email, name: req.body.name });
    
    const { email, password, name } = req.body;

    if (!email || !password || !name) {
      console.log('Registration failed: Missing required fields');
      return res.status(400).json({
        success: false,
        error: 'Email, password, and name are required'
      });
    }

    // Check if user already exists
    const existingUser = await userService.getByEmail(email);
    if (existingUser) {
      console.log('Registration failed: User already exists');
      return res.status(400).json({
        success: false,
        error: 'User with this email already exists'
      });
    }

    // Create new user
    const userData = {
      email,
      password,
      name
    };

    const newUser = await userService.createUser(userData);
    console.log('User registered successfully:', newUser._id);

    // Generate tokens
    const accessToken = generateAccessToken(newUser._id);

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      accessToken,
      user: {
        id: newUser._id,
        email: newUser.email,
        name: newUser.name
      }
    });

  } catch (error) {
    console.error('Error while registering user:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// Login route
router.post('/login', async (req, res) => {
  try {
    console.log('Login attempt with email:', req.body.email);
    
    const { email, password } = req.body;

    if (!email || !password) {
      console.log('Login failed: Missing credentials');
      return res.status(400).json({
        success: false,
        error: 'Email and password are required'
      });
    }

    // Get user by email
    const user = await userService.getByEmail(email);
    if (!user) {
      console.log('Login failed: User not found');
      return res.status(400).json({
        success: false,
        error: 'Invalid email or password'
      });
    }

    // Validate password
    console.log('Validating password for user:', user._id);
    const isValidPassword = await validatePassword(password, user.password);
    if (!isValidPassword) {
      console.log('Login failed: Invalid password');
      return res.status(400).json({
        success: false,
        error: 'Invalid email or password'
      });
    }

    // Generate tokens
    const accessToken = generateAccessToken(user._id);
    const refreshToken = generateRefreshToken(user._id);

    // Update user's refresh token
    await userService.updateUser(user._id, { refreshToken });

    console.log('User logged in successfully:', user._id);

    res.json({
      success: true,
      message: 'Login successful',
      accessToken,
      refreshToken,
      user: {
        id: user._id,
        email: user.email,
        name: user.name
      }
    });

  } catch (error) {
    console.error('Error while logging in user:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// Logout route
router.post('/logout', async (req, res) => {
  try {
    console.log('Logout attempt');
    
    // In a real implementation, you might want to invalidate the refresh token
    // For now, we'll just return success
    res.json({
      success: true,
      message: 'Logout successful'
    });

  } catch (error) {
    console.error('Error while logging out user:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

module.exports = router;
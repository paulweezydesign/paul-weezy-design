const { randomUUID } = require('crypto');

const User = require('../models/User');
const { hashPassword } = require('../utils/password');

/**
 * Create a new user
 * @param {Object} userData - The user data
 * @returns {Promise<Object>} - The created user
 */
const createUser = async (userData) => {
  try {
    console.log('Creating new user with data:', JSON.stringify(userData, null, 2));
    
    // Hash the password before saving
    const hashedPassword = await hashPassword(userData.password);
    
    const user = new User({
      email: userData.email,
      password: hashedPassword,
      name: userData.name
    });
    
    const savedUser = await user.save();
    console.log(`User created successfully with ID: ${savedUser._id}`);
    return savedUser;
  } catch (error) {
    console.error('Error creating user:', error);
    throw error;
  }
};

/**
 * Get user by email
 * @param {String} email - The user email
 * @returns {Promise<Object>} - The user object
 */
const getByEmail = async (email) => {
  try {
    console.log(`Fetching user with email: ${email}`);
    const user = await User.findOne({ email });
    if (!user) {
      console.log(`User with email ${email} not found`);
      return null;
    }
    console.log(`Retrieved user: ${user._id}`);
    return user;
  } catch (error) {
    console.error(`Error getting user by email ${email}:`, error);
    throw error;
  }
};

/**
 * Get user by ID
 * @param {String} id - The user ID
 * @returns {Promise<Object>} - The user object
 */
const getById = async (id) => {
  try {
    console.log(`Fetching user with ID: ${id}`);
    const user = await User.findById(id);
    if (!user) {
      console.log(`User with ID ${id} not found`);
      return null;
    }
    console.log(`Retrieved user: ${user.email}`);
    return user;
  } catch (error) {
    console.error(`Error getting user by ID ${id}:`, error);
    throw error;
  }
};

/**
 * Update user
 * @param {String} id - The user ID
 * @param {Object} updateData - The data to update
 * @returns {Promise<Object>} - The updated user
 */
const updateUser = async (id, updateData) => {
  try {
    console.log(`Updating user ${id} with data:`, JSON.stringify(updateData, null, 2));
    const updatedUser = await User.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!updatedUser) {
      console.log(`User with ID ${id} not found for update`);
      return null;
    }

    console.log(`User ${id} updated successfully`);
    return updatedUser;
  } catch (error) {
    console.error(`Error updating user ${id}:`, error);
    throw error;
  }
};

/**
 * Delete user
 * @param {String} id - The user ID
 * @returns {Promise<Object>} - The deleted user
 */
const deleteUser = async (id) => {
  try {
    console.log(`Deleting user with ID: ${id}`);
    const deletedUser = await User.findByIdAndDelete(id);
    if (!deletedUser) {
      console.log(`User with ID ${id} not found for deletion`);
      return null;
    }
    console.log(`User ${id} deleted successfully`);
    return deletedUser;
  } catch (error) {
    console.error(`Error deleting user ${id}:`, error);
    throw error;
  }
};

module.exports = {
  createUser,
  getByEmail,
  getById,
  updateUser,
  deleteUser
};
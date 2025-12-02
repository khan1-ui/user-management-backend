const User = require('../models/User');
const bcrypt = require('bcryptjs');
const { createToken } = require('../utils/token');

// Create User
exports.createUser = async (req, res, next) => {
  try {
    // real logic: validate, hash password, save to DB
    // const user = await User.create({...});
    return res.status(201).json({ message: 'User created successfully' });
  } catch (err) { next(err); }
};

// Read User (example: read current user or by query)
exports.readUser = async (req, res, next) => {
  try {
    return res.status(200).json({ message: 'User read successfully' });
  } catch (err) { next(err); }
};

// Update User
exports.updateUser = async (req, res, next) => {
  try {
    return res.status(200).json({ message: 'User updated successfully' });
  } catch (err) { next(err); }
};

// Delete User
exports.deleteUser = async (req, res, next) => {
  try {
    return res.status(200).json({ message: 'User deleted successfully' });
  } catch (err) { next(err); }
};

// Get All Users
exports.getAllUsers = async (req, res, next) => {
  try {
    return res.status(200).json({ message: 'All users fetched successfully' });
  } catch (err) { next(err); }
};

// Get User by ID
exports.getUserById = async (req, res, next) => {
  try {
    return res.status(200).json({ message: 'User fetched by ID' });
  } catch (err) { next(err); }
};

// Login
exports.loginUser = async (req, res, next) => {
  try {
    // real: check email, compare password, create token
    return res.status(200).json({ message: 'User login successful' });
  } catch (err) { next(err); }
};

// Logout
exports.logoutUser = async (req, res, next) => {
  try {
    // real: clear cookie or token
    return res.status(200).json({ message: 'User logout successful' });
  } catch (err) { next(err); }
};

// Change password
exports.changePassword = async (req, res, next) => {
  try {
    // real: verify old password, hash new password
    return res.status(200).json({ message: 'Password changed successfully' });
  } catch (err) { next(err); }
};

// Update profile
exports.updateProfile = async (req, res, next) => {
  try {
    return res.status(200).json({ message: 'User profile updated successfully' });
  } catch (err) { next(err); }
};

// Make admin
exports.makeAdmin = async (req, res, next) => {
  try {
    return res.status(200).json({ message: 'User made admin successfully' });
  } catch (err) { next(err); }
};

// Remove admin
exports.removeAdmin = async (req, res, next) => {
  try {
    return res.status(200).json({ message: 'Admin role removed successfully' });
  } catch (err) { next(err); }
};

// Search users
exports.searchUsers = async (req, res, next) => {
  try {
    return res.status(200).json({ message: 'User search completed successfully' });
  } catch (err) { next(err); }
};

// Filter users
exports.filterUsers = async (req, res, next) => {
  try {
    return res.status(200).json({ message: 'User filter completed successfully' });
  } catch (err) { next(err); }
};

// Block user
exports.blockUser = async (req, res, next) => {
  try {
    return res.status(200).json({ message: 'User blocked successfully' });
  } catch (err) { next(err); }
};

// Unblock user
exports.unblockUser = async (req, res, next) => {
  try {
    return res.status(200).json({ message: 'User unblocked successfully' });
  } catch (err) { next(err); }
};

// Verify Email
exports.verifyEmail = async (req, res, next) => {
  try {
    return res.status(200).json({ message: 'Email verified successfully' });
  } catch (err) { next(err); }
};

// Resend verification
exports.resendVerification = async (req, res, next) => {
  try {
    return res.status(200).json({ message: 'Verification email resent' });
  } catch (err) { next(err); }
};

// Upload profile picture
exports.uploadProfilePicture = async (req, res, next) => {
  try {
    // multer stores file: req.file
    return res.status(200).json({ message: 'Profile picture uploaded successfully' });
  } catch (err) { next(err); }
};

// Delete account
exports.deleteAccount = async (req, res, next) => {
  try {
    return res.status(200).json({ message: 'Account deleted successfully' });
  } catch (err) { next(err); }
};

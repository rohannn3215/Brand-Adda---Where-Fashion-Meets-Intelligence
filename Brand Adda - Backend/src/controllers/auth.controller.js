const jwt = require('jsonwebtoken');
const User = require('../models/User');
const env = require('../config/env');
const { successResponse, errorResponse } = require('../utils/apiResponse');

// Helper to generate JWT token
const generateToken = (id) => {
  return jwt.sign({ id }, env.JWT_SECRET, {
    expiresIn: env.JWT_EXPIRES_IN || '7d'
  });
};

/**
 * @desc    Register a new user
 * @route   POST /api/auth/register
 * @access  Public
 */
const register = async (req, res) => {
  try {
    const { name, email, password, role, phone, street, city, state, pincode } = req.body;

    if (!name || !email || !password) {
      return errorResponse(res, 'Name, email, and password are required', 400, 'VALIDATION_ERROR');
    }

    if (password.length < 6) {
      return errorResponse(res, 'Password must be at least 6 characters', 400, 'PASSWORD_TOO_SHORT');
    }

    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return errorResponse(res, 'An account with this email already exists', 409, 'EMAIL_EXISTS');
    }

    // Role can only be admin if requested as admin or for specific admin emails
    const assignedRole = role === 'admin' ? 'admin' : 'customer';

    const user = await User.create({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password,
      role: assignedRole,
      phone: phone || '',
      shippingAddress: {
        street: street || '',
        city: city || '',
        state: state || 'Maharashtra',
        pincode: pincode || ''
      }
    });

    const token = generateToken(user._id);

    return successResponse(res, {
      user: {
        id: user._id,
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        phone: user.phone,
        shippingAddress: user.shippingAddress,
        createdAt: user.createdAt
      },
      token
    }, 'Account registered successfully', 201);
  } catch (error) {
    return errorResponse(res, error.message, 500, 'REGISTRATION_FAILED');
  }
};

/**
 * @desc    Authenticate user & get token
 * @route   POST /api/auth/login
 * @access  Public
 */
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return errorResponse(res, 'Please provide both email and password', 400, 'CREDENTIALS_MISSING');
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() }).select('+password');
    if (!user) {
      return errorResponse(res, 'Invalid email or password', 401, 'INVALID_CREDENTIALS');
    }

    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return errorResponse(res, 'Invalid email or password', 401, 'INVALID_CREDENTIALS');
    }

    const token = generateToken(user._id);

    return successResponse(res, {
      user: {
        id: user._id,
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        phone: user.phone,
        shippingAddress: user.shippingAddress,
        createdAt: user.createdAt
      },
      token
    }, 'Logged in successfully');
  } catch (error) {
    return errorResponse(res, error.message, 500, 'LOGIN_FAILED');
  }
};

/**
 * @desc    Get current logged in user
 * @route   GET /api/auth/me
 * @access  Private
 */
const getMe = async (req, res) => {
  try {
    return successResponse(res, req.user, 'Current user retrieved');
  } catch (error) {
    return errorResponse(res, error.message, 500, 'ME_FAILED');
  }
};

/**
 * @desc    Update user profile & address
 * @route   PUT /api/auth/profile
 * @access  Private
 */
const updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return errorResponse(res, 'User not found', 404, 'NOT_FOUND');
    }

    if (req.body.name) user.name = req.body.name;
    if (req.body.phone) user.phone = req.body.phone;
    if (req.body.shippingAddress) {
      user.shippingAddress = {
        ...user.shippingAddress,
        ...req.body.shippingAddress
      };
    }

    await user.save();

    return successResponse(res, {
      id: user._id,
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      phone: user.phone,
      shippingAddress: user.shippingAddress
    }, 'Profile updated successfully');
  } catch (error) {
    return errorResponse(res, error.message, 500, 'PROFILE_UPDATE_FAILED');
  }
};

module.exports = {
  register,
  login,
  getMe,
  updateProfile
};

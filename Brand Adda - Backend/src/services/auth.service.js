const User = require('../models/User');
const generateToken = require('../utils/generateToken');

class AuthService {
  async registerUser(userData) {
    const { name, email, password, phone } = userData;
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      const error = new Error('User already exists with this email');
      error.statusCode = 400;
      error.errorCode = 'USER_EXISTS';
      throw error;
    }

    const user = await User.create({
      name,
      email,
      password,
      phone: phone || ''
    });

    const token = generateToken(user._id, user.role);

    return {
      user: user.toJSON(),
      token
    };
  }

  async loginUser(email, password) {
    const user = await User.findOne({ email }).select('+password');

    if (!user || !(await user.comparePassword(password))) {
      const error = new Error('Invalid email or password');
      error.statusCode = 401;
      error.errorCode = 'INVALID_CREDENTIALS';
      throw error;
    }

    const token = generateToken(user._id, user.role);

    return {
      user: user.toJSON(),
      token
    };
  }

  async getUserProfile(userId) {
    const user = await User.findById(userId);
    if (!user) {
      const error = new Error('User not found');
      error.statusCode = 404;
      error.errorCode = 'USER_NOT_FOUND';
      throw error;
    }
    return user;
  }
}

module.exports = new AuthService();

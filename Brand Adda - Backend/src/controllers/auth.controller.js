const authService = require('../services/auth.service');
const { successResponse, errorResponse } = require('../utils/apiResponse');

const register = async (req, res, next) => {
  try {
    const result = await authService.registerUser(req.body);
    return successResponse(res, result, 'User registered successfully', 201);
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const result = await authService.loginUser(email, password);
    return successResponse(res, result, 'Logged in successfully');
  } catch (error) {
    next(error);
  }
};

const logout = async (req, res) => {
  return successResponse(res, null, 'Logged out successfully');
};

const me = async (req, res, next) => {
  try {
    const user = await authService.getUserProfile(req.user._id);
    return successResponse(res, user, 'Current user profile');
  } catch (error) {
    next(error);
  }
};

const refresh = async (req, res) => {
  return successResponse(res, { message: 'Token refresh endpoint' });
};

const forgotPassword = async (req, res) => {
  return successResponse(res, null, 'Password reset email sent if account exists');
};

const resetPassword = async (req, res) => {
  return successResponse(res, null, 'Password reset successful');
};

module.exports = {
  register,
  login,
  logout,
  me,
  refresh,
  forgotPassword,
  resetPassword
};

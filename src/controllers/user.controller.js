const userService = require('../services/user.service');
const responseHandler = require('../utils/responseHandler');

exports.register = async (req, res, next) => {
  try {
    const user = await userService.registerUser(req.body, req.user);
    responseHandler.success(res, 'User registered successfully', user);
  } catch (error) {
    next(error);
  }
};

exports.login = async (req, res, next) => {
  try {
    const result = await userService.loginUser(req.body.email, req.body.password);
    responseHandler.success(res, 'Login successful', result);
  } catch (error) {
    next(error);
  }
};

exports.getAll = async (req, res, next) => {
  try {
    const users = await userService.getUsers();
    responseHandler.success(res, 'Users fetched successfully', users);
  } catch (error) {
    next(error);
  }
};

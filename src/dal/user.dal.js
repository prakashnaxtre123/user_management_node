const User = require('../models/user.model');

exports.createUser = async (data) => {
  return await User.create(data);
};

exports.findUserByEmail = async (email) => {
  return await User.findOne({ email });
};

exports.findAllUsers = async () => {
  return await User.find();
};

exports.findUserById = async (id) => {
  return await User.findById(id);
};

exports.updateUser = async (id, data) => {
  return await User.findByIdAndUpdate(id, data, { new: true });
};

exports.deleteUser = async (id) => {
  return await User.findByIdAndDelete(id);
};

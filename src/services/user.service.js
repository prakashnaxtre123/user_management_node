const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const userDAL = require('../dal/user.dal');
const ROLES = require('../constants/roles');



exports.registerUser = async (data, loggedInUser) => {
  const existing = await userDAL.findUserByEmail(data.email);
  if (existing) throw new Error('Email already exists');

  const hashedPassword = await bcrypt.hash(data.password, 10);
  data.password = hashedPassword;

  // Only ADMIN can create ADMIN
  if (data.role === ROLES.ADMIN) {
    if (!loggedInUser || loggedInUser.role !== ROLES.ADMIN) {
      throw new Error('Only admin can create admin user');
    }
  }

  return await userDAL.createUser(data);
};

exports.loginUser = async (email, password) => {
  const user = await userDAL.findUserByEmail(email);
  if (!user) throw new Error('Invalid credentials');

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) throw new Error('Invalid credentials');

  const token = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '1d' }
  );

  return { user, token };
};

exports.getUsers = async () => {
  return await userDAL.findAllUsers();
};

exports.getUserById = async (id) => {
  const user = await userDAL.findUserById(id);
  if (!user) throw new Error('User not found');
  return user;
};

exports.updateUser = async (id, data) => {
  return await userDAL.updateUser(id, data);
};

exports.deleteUser = async (id) => {
  return await userDAL.deleteUser(id);
};

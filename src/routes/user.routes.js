const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const roleMiddleware = require('../middlewares/role.middleware');
const ROLES = require('../constants/roles');

// Public
router.post('/login', userController.login);

// Admin only route
router.post(
  '/register',
  authMiddleware,
  roleMiddleware(ROLES.ADMIN),
  userController.register
);

// Admin can view all users
router.get(
  '/',
  authMiddleware,
  roleMiddleware(ROLES.ADMIN),
  userController.getAll
);

module.exports = router;

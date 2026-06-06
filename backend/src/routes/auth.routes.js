const express = require('express');
const authRouter = express.Router();
const authController = require('../controllers/auth.controllers');
const authMiddleware= require('../middlewares/auth.middleware');
const userModel = require('../models/user.model');
/**
 * @route POST /api/auth/register
 * @description Register a new user
 * * @access Public
 */
authRouter.post("/register",authController.registerUserContoller);
/**
 * @route POST /api/auth/login
 * @description Login a user
 * * @access Public
 */
authRouter.post("/login",authController.loginUserController);

/**
 * @route POST /api/auth/logout
 * @description Logout a user
 * * @access public
 */
authRouter.post("/logout",authController.logoutUserController);

/**
 * @route GET /api/aut/get-me
 * @description get the current logged in user
 * * @access private
 */
authRouter.get("/get-me",authMiddleware.authUser,authController.getMeController);
  

module.exports = authRouter;
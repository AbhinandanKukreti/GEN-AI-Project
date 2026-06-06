const userModel = require('../models/user.model');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const blacklistModel = require('../models/blacklist.model');
/**
 * @route POST /api/auth/register
 * @description Register a new user
 * * @access Public
 */
async function registerUserContoller(req,res){
      try {
            const {username,email,password} = req.body;
            if(!username || !email || !password){
              return res.status(400).json({message : 'All fields are required'});
            }

            const isUserExist = await userModel.findOne({
              $or : [
                  {username},
                  {email}]
            });
            if(isUserExist){
              return res.status(400).json({message : 'Username or email already exists'});
            }
            const hash  = await bcrypt.hash(password,10);
            const user = await userModel.create({
              username,
              email,
              password : hash,
            })
            const token = jwt.sign({id : user._id}, process.env.JWT_SECRET, {expiresIn : '1d'});
            res.cookie("token", token)
            res.status(201).json({
              message : 'User registered successfully',
              user : {
                  id : user._id,
                  username : user.username,
                  email : user.email
              }
            });
      } catch (error) {
            console.error('Registration error:', error);
            res.status(500).json({message : 'Internal server error', error: error.message});
      }
}

async function loginUserController(req,res){
    try {
        const {email,password} = req.body;

        const user = await userModel.findOne({email});
        if(!user){
            return res.status(400).json({message : 'Invalid email or password'});
        }
        const isPasswordMatch = await bcrypt.compare(password,user.password);
        if(!isPasswordMatch){
            return res.status(400).json({message : 'Invalid email or password'});
        }
        const token = jwt.sign({id : user._id}, process.env.JWT_SECRET, {expiresIn : '1d'});
        res.cookie("token", token)
        res.status(200).json({
            message : 'User logged in successfully',
            user : {
                id : user._id,
                username : user.username,
                email : user.email
            }
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({message : 'Internal server error', error: error.message});
    }
}
async function logoutUserController(req,res){
    try {
        const token = req.cookies.token;
        if(token){
          await blacklistModel.create({token});
          res.clearCookie("token"); 

          res.status(200).json({message : 'User logged out successfully'});
        } else {
          res.status(400).json({message : 'No token found'});
        }
    } catch (error) {
        console.error('Logout error:', error);
        res.status(500).json({message : 'Internal server error', error: error.message});
    }
}
async function getMeController(req,res){
    try {
        const user = await userModel.findById(req.user.id)
        if(!user){
            return res.status(404).json({message : 'User not found'});
        }
        res.status(200).json({
            message : 'User fetched successfully',
            user : {
                id : user._id,
                username : user.username,
                email : user.email
            }
        });
    } catch (error) {
        console.error('GetMe error:', error);
        res.status(500).json({message : 'Internal server error', error: error.message});
    }
}
module.exports = {
    registerUserContoller,
    loginUserController,
    logoutUserController,
    getMeController                                          
};
  
module.exports = {
    registerUserContoller,
    loginUserController,
    logoutUserController,
    getMeController                                          
};
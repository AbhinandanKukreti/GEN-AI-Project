const jwt = require("jsonwebtoken");
const blacklistModel = require("../models/blacklist.model");


async function authUser(req, res, next) {
    const token = req.cookies.token;
    if(!token){
        return res.status(401).json({message: "Unauthorized"});
    }

    const blacklistToken = await blacklistModel.findOne({token});
    if(blacklistToken){
        return res.status(401).json({message: "Unauthorized"});
    }
    try{
   const decoded = jwt.verify(token, process.env.JWT_SECRET)
   req.user = decoded;
   next();
    }
    catch(err){
        return res.status(401).json({message: "Unauthorized"});
    }
}
module.exports = {authUser};

require('dotenv').config();
const jwt = require('jsonwebtoken');

// Blocks a request with no valid token

function requireLogin(req,res,next){
    const header = req.headers.authorization || ''
    const [scheme,token] = header.split(' ');

    if (scheme !== 'Bearer' || !token){
        return res.status(401).json({
            error:'You must have a valid token.Please try again with a good token.'
        });

    }

    try{
        req.user =jwt.verify(token, process.env.JWT_SECRET_KEY);
        return next();
    }catch(err){
        return res.status(401).json({
            error:"Your token is invalid or has expired"
        });
    }
}

module.exports={requireLogin};
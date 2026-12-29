const jwt =require('jsonwebtoken');
require('dotenv').config();


console.log(jwt.sign({role: 'clerk'}, process.env.JWT_SECRET_KEY, {expiresIn: '1h'}));
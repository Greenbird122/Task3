const jwt =require('jsonwebtoken');
require('dotenv').config();

function login(req,res){
    const {username, password} =req.body || {};
    if(!username || !password) {
        return res.status(400).json({
            error:"Username and password are required"
        });
    }

    const token = jwt.sign(
        {role :'clerk',username},
        process.env.JWT_SECRET_KEY,
        {expiresIn :'1h'}
    );
    res.status(200).json({token});
};

module.exports ={login};
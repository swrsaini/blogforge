import bcrypt from 'bcrypt';
import User from "../models/users.js";
import jwt from 'jsonwebtoken'


export const isUserExist = async(req,res,next)=>{
    const  {username,email} = req.body;
    try{
        const user = await User.findOne({
            $or: [{username},{email}]
        })

        if(!user){
            return next();
        }

        if(user.email === email){
            return res.status(409).json({message: 'Email already exist'});
        }
        if(user.username === username){
            return res.status(409).json({message: 'Username already taken'});
        }
    }
    catch(err){
        console.log('authmiddleware')
        return res.json({err: err});
    }
}

export const isUserPasswordValid = async(req,res,next)=>{
    const {username, password} = req.body;
    try{
        const user = await User.findOne({username});
        if(!user){
            return res.status(404).json({
                success: false,
                message: 'user not found'
            })
        }
        const isCorrect = await bcrypt.compare(password, user.passwordHash);

        if(!isCorrect){
            return res.json({
                success: false,
                message: 'Invalid Password'});
        }

        req.user = {
            id: user._id,
            fullname: user.fullname,
            username: user.username,
            email: user.email
        };
        return next();
    }
    catch(err){
        console.log(err);
        return res.json({err:err});
    }
}

export const isAuthenticated = (req,res,next)=>{
    const JWT_SECRET = process.env.JWT_SECRET
    const authHeader = req.headers.authorization;
    if(!authHeader || !authHeader.startsWith('Bearer')){
        return res.status(401).json({
            success: false,
            message: 'No token provided or invalid format'
        })
        
    }
    const token = authHeader.split(' ')[1];
    try{
        const decoded = jwt.verify(token,JWT_SECRET);
        req.user = decoded;
        next();
    }
    catch(err){
        res.status(400).json({
            success: false,
            message: err
        })
    }
    
}

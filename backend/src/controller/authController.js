import User from "../models/users.js";
import bcrypt from "bcrypt";
import jwt from 'jsonwebtoken';



export const registerUser = async(req,res)=>{
    const {username, fullname, email, password} = req.body;

    try{
        const passwordHash = await bcrypt.hash(password, 12);
        const user = await User.create({username,fullname,email,passwordHash});
        return res.status(201).json({
            success: true,
            message: 'User registered successfully',
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                fullname: user.fullname
            }
        })
    }
    catch(err){
        res.json(err);
    }
} 


export const signInUser = (req,res)=>{
    const {username} = req.body;
    const jwtSecret = process.env.JWT_SECRET;
    const payload = {
        username
    }
    console.log('JWT_SECRET:', process.env.JWT_SECRET);

    try{
        const token = jwt.sign(payload,jwtSecret,{
            expiresIn: '15m'
        });
        return res.json({
            success: true,
            message: 'User Signed in successfully',
            token: token});
    }
    catch(err){
        console.error(err);
        res.json(err);
    }
}



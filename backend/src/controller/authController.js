import User from "../models/users.js";
import bcrypt from "bcrypt";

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


import User from "../models/users.js";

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

// export const isUserAuthenticated = (req,res,next){
    
// }

export default isUserExist;
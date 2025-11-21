import express from 'express';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import jwt from "jsonwebtoken";
import middleware from '../middleware/middleware.js';
const router = express.Router();

router.post('/register', async (req, res) => {
   try{
    const {name,email,password}=req.body;
    const user=await User.findOne({email});
    if(user){
        return res.status(401).json({message:"User already exists"});
    }
    const hashedPassword=await bcrypt.hash(password, 10); // For simplicity, not hashing the password here
   const newUser=new User({
    name,
    email,
    password: hashedPassword
});
await newUser.save();
return res.status(201).json({success:true,message:"User registered successfully"});
}catch(err){ 
    console.error("Error in /register:", err.message);
    return res.status(500).json({success:false,message:"Error in adding user",error:err.message} );
   }
});
router.post('/login', async (req, res) => {
   try{
    const {email,password}=req.body;
    const user=await User.findOne({email});
    if(!user){
        return res.status(401).json({message:"User Not exists"});
    }
    const checkPassword=await bcrypt.compare(password,user.password);
    if(!checkPassword){
        return res.status(401).json({message:"Wrong Credentials"});
    }
   const token = jwt.sign(
  { id: user._id },
  "secretkey",
  { expiresIn: "1d" }
);

return res.status(201).json({success:true,token,user:{name:user.name},message:"Loginsuccessfully"});
}catch(err){ 
    
    return res.status(500).json({success:false,message:"Error in login"} );
   }
});
router.get("/verify", middleware, async (req, res) => {
    return res.status(200).json({
        success: true,
        user: { name: req.user.name, id: req.user.id }
    });
});

export default router;
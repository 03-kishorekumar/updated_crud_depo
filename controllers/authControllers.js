import userModel from "../model/user.js";

import bcrypt from "bcrypt";

import jwt from "jsonwebtoken";

const userregister=async(req,res,next)=>{
  try {

   console.log("Request Body :",req.body);

   const {name,email,password}=req.body

   const existingUser = await userModel.findOne({ email });
   if (existingUser) {
    return res.status(400).json({ success: false, message: "User already exists" });
   }

   const hashedPassword = await bcrypt.hash(password, 10);

   const Newuser=  new userModel({
    name,
    email,
    password : hashedPassword
   })

   await Newuser.save()

   res.status(200).json({success:true,message:"User added successfully.", Newuser})

  } catch (error) {
    console.log(error)
    next(error)
    return  res.status(500).json({success:false,message:"Internal server eror"})
  }
}

const userlogin=async(req,res,next)=>{

    const {email,password}=req.body

    try {
    const user = await userModel.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    const token = jwt.sign({ id: userModel._id, email: user.email }, process.env.JWT_SECRET, {
      expiresIn: "1h"
    });

    res.json({success: true, message: "Login successful", token });
  } catch (error) {
    console.log(error)
    next(error)
    return  res.status(500).json({success:false,message:"Internal server eror"})
  }

} 

export {userregister,userlogin}
import productModel from "../model/product.js";

import { validationResult } from "express-validator";


const productpost=async(req,res,next)=>{
  try {

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

   console.log("Request Body :",req.body);

   const {product_name,product_price,product_description}=req.body

   const existingProduct = await productModel.findOne({ product_name });
   if (existingProduct) {
    return res.status(400).json({ success: false, message: "Product already exists" });
   }

   const Newproduct=  new productModel({
    product_name,
    product_price,
    product_description
   })

   await Newproduct.save()

   res.status(200).json({success:true,message:"Product added successfully.", Newproduct})

  } catch (error) {
    console.log(error)
    next(error)
  return  res.status(500).json({success:false,message:"Internal server eror"})
  }
}

const getallproduct=async(req,res,next)=>{
  try {
    const allproduct=await productModel.find()
    res.status(200).json({success:true,message:"Product fetched Successfully.",allproduct})
  } catch (error) {
    console.log(error)
    next(error)
  return  res.status(500).json({success:false,message:"Internal server eror"})
  }
}

const singleproduct=async(req,res,next)=>{
  try {
    const {id}=req.params
    const products=await productModel.findById(id)
    res.status(200).json({success:true,message:`Product Fetched Successfully for id ${id}.`,products})
  } catch (error) {
    console.log(error)
    next(error)
    return  res.status(500).json({success:false,message:"Internal server eror"})
  }
}

const Updateproduct=async(req,res,next)=>{
  
  try {

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }
    const {id}=req.params
    const products=await productModel.findByIdAndUpdate(id,req.body,{new:true})
    res.status(200).json({success:true,message:`product Updated Successfully for id ${id}.`,products})
  } catch (error) {
    console.log(error)
    next(error)
    return  res.status(500).json({success:false,message:"Internal server eror"})
  }
}

const deleteproduct=async(req,res,next)=>{
  try{
    const {id} = req.params
    const delete_product=await productModel.findByIdAndDelete(id)
    res.status(200).json({success:true,message:`Product Deleted Successfully for id ${id}.`,delete_product})
  }catch(error){
    console.log(error)
    next(error)
    return  res.status(500).json({success:false,message:"Internal server eror"})
  }
  }

export {productpost,getallproduct,singleproduct,Updateproduct,deleteproduct}
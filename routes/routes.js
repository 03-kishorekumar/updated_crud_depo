import express from "express";

import { authMiddleware } from "../middleware/authMiddlewar.js";

import { productpost,getallproduct,singleproduct,Updateproduct,deleteproduct } from "../controllers/productControllers.js";

import { userregister } from "../controllers/authControllers.js";

import { userlogin } from "../controllers/authControllers.js";

import { body } from "express-validator";

const routers = express.Router();

const productValidation = [
  body("product_name").isString().withMessage("Product name must be a string").notEmpty().withMessage("Product name is required"),
  body("product_price").isFloat({ gt: 0 }).withMessage("Price must be a positive number"),
  body("product_description").isString().notEmpty().withMessage("Description is required")
];


routers.post("/product",authMiddleware,productValidation,productpost)

routers.get("/getallproduct",getallproduct)

routers.get("/singleproduct/:id",singleproduct)

routers.put("/updateproduct/:id",authMiddleware,productValidation,Updateproduct)

routers.delete("/deleteproduct/:id",authMiddleware,deleteproduct)

routers.post("/userregister",userregister)

routers.post("/userlogin",userlogin)



export default routers
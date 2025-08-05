import express from "express";
import connectDB from "./db/db.js";
import { Product } from "./models/product.model.js";
import { CartItem } from "./models/cart.model.js";
import cors from "cors";

const app = express();

app.use(cors())

app.get("/api/products",async (req,res)=>{
    try{
         const products = await Product.find();
        res.json(products);
    }catch(err){
        console.log("error from api/product",err.message);
    }
})

app.post("/api/cart", async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;
    if (!productId) {
      return res.status(400).json({ error: "productId required" });
    }
    const item =
      (await CartItem.findOneAndUpdate(
        { product: productId },
        { $inc: { quantity } },
        { new: true }
      )) ||
      (await CartItem.create({ product: productId, quantity }));

    res.status(201).json(item);
  } catch (err) {
    res.status(500).json({ error: "Could not add to cart" });
  }
});


connectDB()
.then(()=>{
    app.listen(3000,()=>{
        console.log("Server is running on port ", 3000);
    })
})
.catch((err)=>{
    console.log("error from index file",err.message);
})
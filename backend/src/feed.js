import { Product } from "./models/product.model.js";


async function saveProducts(){
    try{

        const res = await fetch("https://fakestoreapi.com/products");
        const products = await res.json();

        await Product.insertMany(products);

    }catch(err){
        console.error("error not sending data",err.message);

    }


}

export default saveProducts;
import mongoose from "mongoose";


async function connectDB(){
    try{

        const connect = await mongoose.connect("mongodb+srv://mohitMongoDB:Xa7fUsq22muMKn@cluster0.pe4ug.mongodb.net/ecommerce"); 
    }catch(err){
        console.log("error from coneection",err.message);
    }
}


export default connectDB;
import mongoose ,{} from "mongoose";

const productSchema = mongoose.Schema(
    {

        title:{
            type: String,
            required: true,
        },
        price:{
            type: Number,
            required: true,
        },
        description:{
            type:String,
        },
        category:{
            type: String,
            required:true,
        },
        image:{
            type:String,
        }


    },
    {timeStamps: true}
)

export const Product = mongoose.model("Product",productSchema);

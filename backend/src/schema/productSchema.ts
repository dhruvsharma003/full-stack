import mongoose from "mongoose";
import IProduct from "../model/product.js";
const productSchema = new mongoose.Schema<IProduct>({
    id: { type: mongoose.Schema.Types.ObjectId, required: true },
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    productCode: { type: String, required: true },
    Rating: { type: Number, required: true },
    imageurl: { type: String, required: true },
    //productAvailabe: { type: String, required: true }
});
const Product = mongoose.model<IProduct>("Product", productSchema);
export default Product;
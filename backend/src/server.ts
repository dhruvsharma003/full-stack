import express from "express";
import productRouter from "./router/productRouter.js";
import {connectDB} from "./config/dbconfig.js";
const app = express();
const PORT = process.env.PORT || 5000;
app.use(express.json());
app.use("/api/products", productRouter);
connectDB("mongodb+srv://admin:admin@expresscluster.04lhmm7.mongodb.net/productsdb")
.then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
})
.catch((error:Error) => {
    console.error("Error connecting to MongoDB:", error);
    process.exit(1);
});
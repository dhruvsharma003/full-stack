import mongoose from "mongoose";
import process from "process";
export const connectDB = async (mongoUrl:string): Promise<void> => {
    try {
        await mongoose.connect(mongoUrl);
        console.log("MongoDB connected successfully");
    } catch (error) {
        console.error("Error connecting to MongoDB:", error);
        process.exit(1);//exit the process with a failure 
    }
}
import express, { Request, Response } from "express";
const router=express.Router();
import {getAllProducts} from "../service/productService.js";
router.route("/").get(async (req: Request, res: Response) => {
    try {
        const products = await getAllProducts();
        res.json(products);
    } catch (error) {
        console.error("Error fetching products:", error);
        res.status(500).json({ error: "Failed to fetch products" });
    }
});
export default router;
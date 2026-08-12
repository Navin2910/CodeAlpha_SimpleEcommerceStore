import express from "express";

import {
    createOrder,
    getMyOrders,
    getOrderById
} from "../controllers/orderControllers.js";

import { Protect } from "../middleware/authMiddleware.js";

const router = express.Router();


// Create order
router.post("/", Protect, createOrder);


// My orders
router.get("/my-orders", Protect, getMyOrders);


// Single order
router.get("/:id", Protect, getOrderById);


export default router;
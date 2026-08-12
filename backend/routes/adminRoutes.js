import express from "express";

import {
    getAllOrders,
    updateOrderStatus
} from "../controllers/orderControllers.js";

import { Protect } from "../middleware/authMiddleware.js";
import { admin } from "../middleware/adminMiddleware.js";

const router = express.Router();


// Get all orders
router.get(
    "/orders",
    Protect,
    admin,
    getAllOrders
);


// Update order status
router.put(
    "/orders/:id",
    Protect,
    admin,
    updateOrderStatus
);


export default router;
import express from "express";
const router = express.Router();
import auth from "../middleware/Auth.js";
import { fetchorder, placeorder, successorder } from "../controllers/orderControllers.js";

router.post("/placeorder",auth,placeorder);
router.get("/fetch-order",auth,fetchorder);
router.get("/fetch-successorder/:id",auth,successorder)

export default router;

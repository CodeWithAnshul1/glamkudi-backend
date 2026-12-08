import express from "express";
const router =express.Router();
import {createacc,verify,Loggin,me, addnewaddress,deleteAddress} from "../controllers/userControllers.js"
import auth from "../middleware/Auth.js"

router.post("/signup-otp",createacc);
router.post("/verify-otp",verify);
router.post("/sign-in",Loggin);
router.get("/me",auth,me);
router.post("/add-address",auth,addnewaddress);
router.delete("/deleteadd/:id",auth,deleteAddress);

export default router;
import express from "express";
import AuthContoller from "../controllers/auth.controller.js";
const router = express.Router();

router.post("/register", AuthContoller.register);
router.post("/login", AuthContoller.login);

export default router;

import express from "express";
import { logInController, registerController, logOutController } from "./auth.controllers";

const router = express.Router()

router.post("/login", logInController)
router.post("/register", registerController)
router.delete("/logout", logOutController)

export default router
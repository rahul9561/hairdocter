import express from "express";

import {
  signup,
  login,
  forgotPassword,
  resetPassword,
  getProfile
} from "../controllers/authController.js";

const router = express.Router();

router.post("/signup", signup);

router.post("/login", login);
router.get("/profile", getProfile);

router.post(
  "/forgot-password",
  forgotPassword
);

router.put(
  "/reset-password/:token",
  resetPassword
);

export default router;
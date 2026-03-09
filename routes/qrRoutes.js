import express from "express";
import { body } from "express-validator";

import { createQrCode, getMyQrs, resolveQrCode } from "../controllers/qrController.js";
import validateRequest from "../middleware/validateMiddleware.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post(
  "/",
  protect,
  [
    body("type")
      .isIn(["url", "text", "email", "phone", "wifi", "contact"])
      .withMessage("Type must be url, text, email, phone, wifi, or contact"),
    body("expiresAt").optional().isISO8601().withMessage("Expiry date must be valid"),
    body("password")
      .optional()
      .isLength({ min: 4, max: 64 })
      .withMessage("Password must be between 4 and 64 characters"),
    validateRequest,
  ],
  createQrCode
);

router.get("/my", protect, getMyQrs);

router.post(
  "/resolve/:shortCode",
  [
    body("password").optional().isString().withMessage("Password must be a string"),
    validateRequest,
  ],
  resolveQrCode
);

export default router;

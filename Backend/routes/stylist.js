import express from "express";
import { verifyToken } from "../middleware/auth.js";

const router = express.Router();

// Protected Recommendation API
router.post("/recommend", verifyToken, (req, res) => {
  const { category } = req.body;

  const recommendations = {
    Casual: ["T-shirt", "Jeans", "Sneakers"],
    Office: ["Formal Shirt", "Trousers", "Leather Shoes"],
    Vacation: ["Shorts", "Hawaiian Shirt", "Sandals"],
    Party: ["Blazer", "Black Shirt", "Boots"]
  };

  res.status(200).json({
    result: recommendations[category] || ["No recommendation found"]
  });
});

export default router;

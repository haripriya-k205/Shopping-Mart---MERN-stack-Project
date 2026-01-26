const express = require("express");
const Order = require("../models/Order");

const router = express.Router();

/* ✅ PLACE ORDER */
router.post("/place", async (req, res) => {
  try {
    const { userId, items, total, address } = req.body;

    if (!userId || !items || items.length === 0) {
      return res.status(400).json({ message: "Invalid order data" });
    }

    const order = new Order({
      userId,
      items,
      total,
      address,
    });

    await order.save();

    res.json({ message: "Order placed successfully" });

  } catch (err) {
    console.log("ORDER ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
});

/* ✅ GET USER ORDERS */
router.get("/:userId", async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.params.userId }).sort({
      createdAt: -1,
    });

    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;

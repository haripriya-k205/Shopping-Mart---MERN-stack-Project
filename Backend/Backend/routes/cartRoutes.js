const express = require("express");
const Cart = require("../models/Cart");
const router = express.Router();

// ✅ GET CART
router.get("/:userId", async (req, res) => {
  const cart = await Cart.findOne({ userId: req.params.userId });
  res.json(cart ? cart.items : []);
});

// ✅ ADD TO CART
router.post("/add", async (req, res) => {
  try {
    const { userId, product } = req.body;

    let cart = await Cart.findOne({ userId });
    if (!cart) cart = new Cart({ userId, items: [] });

    const itemIndex = cart.items.findIndex(
      (i) => i.productId === product.id   // ✅ FRONTEND ID ONLY
    );

    if (itemIndex > -1) {
      cart.items[itemIndex].qty += product.qty || 1;
    } else {
      cart.items.push({
        productId: product.id,   // ✅ FRONTEND ID
        name: product.name,
        price: product.price,
        image: product.image,
        qty: product.qty || 1,
      });
    }

    await cart.save();
    res.json(cart.items);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Cart add error" });
  }
});

// ✅ INCREASE
router.post("/increase", async (req, res) => {
  const { userId, productId } = req.body;

  const cart = await Cart.findOne({ userId });
  const item = cart.items.find((i) => i.productId === productId);
  if (item) item.qty += 1;

  await cart.save();
  res.json(cart.items);
});

// ✅ DECREASE
router.post("/decrease", async (req, res) => {
  const { userId, productId } = req.body;

  const cart = await Cart.findOne({ userId });
  const item = cart.items.find((i) => i.productId === productId);

  if (item) {
    item.qty -= 1;
    if (item.qty <= 0) {
      cart.items = cart.items.filter((i) => i.productId !== productId);
    }
  }

  await cart.save();
  res.json(cart.items);
});

// ✅ REMOVE FULL ITEM
router.post("/remove", async (req, res) => {
  const { userId, productId } = req.body;

  const cart = await Cart.findOne({ userId });
  cart.items = cart.items.filter((i) => i.productId !== productId);

  await cart.save();
  res.json(cart.items);
});

module.exports = router;

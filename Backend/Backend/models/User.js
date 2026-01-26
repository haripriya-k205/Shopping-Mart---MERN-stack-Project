const mongoose = require("mongoose");

const cartItemSchema = new mongoose.Schema({
  id: String,          // product id from frontend
  title: String,
  price: Number,
  image: String,
  qty: Number
});

const wishlistItemSchema = new mongoose.Schema({
  id: String,
  title: String,
  price: Number,
  image: String
});

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: true,
    unique: true
  },

  password: {
    type: String,
    required: true
  },

}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);

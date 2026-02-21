const mongoose = require("mongoose");

const billSchema = new mongoose.Schema({
  billNumber: String,
  mobile: String,
  shopName: String,
  items: [
    {
      name: String,
      qty: Number,
      price: Number
    }
  ],
  totalAmount: Number,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Bill", billSchema);

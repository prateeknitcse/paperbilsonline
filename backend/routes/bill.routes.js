const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/auth.middleware");
const {
  getMyBills,
  addBill,
  downloadBillPdf,
} = require("../controllers/bill.controller");
router.get("/my-bills", authMiddleware, getMyBills);
router.post("/add", addBill);
router.get("/download/:id", authMiddleware, downloadBillPdf);

module.exports = router;

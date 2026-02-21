const Bill = require("../models/Bill");


exports.getMyBills = async (req, res) => {
  try {
    console.log("JWT mobile:", req.user.mobile);

    const bills = await Bill.find({ mobile: req.user.mobile });
    res.status(200).json(bills);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
exports.addBill = async (req, res) => {
  try {
    const { billNumber, mobile, shopName, items, totalAmount } = req.body;

    if (!billNumber || !mobile || !shopName || !items || !totalAmount) {
      return res.status(400).json({ message: "All fields required" });
    }

    const bill = new (require("../models/Bill"))({
      billNumber,
      mobile,
      shopName,
      items,
      totalAmount
    });

    await bill.save();

    res.status(201).json({
      message: "Bill added successfully",
      bill
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
const PDFDocument = require("pdfkit");


exports.downloadBillPdf = async (req, res) => {
  try {
    const billId = req.params.id;

    const bill = await Bill.findById(billId);
    if (!bill) {
      return res.status(404).json({ message: "Bill not found" });
    }

    const doc = new PDFDocument({ margin: 50 });

    res.setHeader(
      "Content-Disposition",
      `attachment; filename=bill-${bill.billNumber}.pdf`
    );
    res.setHeader("Content-Type", "application/pdf");

    doc.pipe(res);
    doc.fontSize(20).text(bill.shopName, { align: "center" });
    doc.moveDown();
    doc.fontSize(12).text(`Bill No: ${bill.billNumber}`);
    doc.text(`Mobile: ${bill.mobile}`);
    doc.text(`Date: ${bill.createdAt.toDateString()}`);
    doc.moveDown();
    doc.fontSize(14).text("Items:");
    doc.moveDown(0.5);

    bill.items.forEach((item, index) => {
      doc.text(
        `${index + 1}. ${item.name} | Qty: ${item.qty} | ₹${item.price}`
      );
    });

    doc.moveDown();
    doc.fontSize(16).text(`Total Amount: ₹${bill.totalAmount}`, {
      align: "right"
    });

    doc.end();

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "PDF generation failed" });
  }
};



const express = require("express");
const router = express.Router();

const pdfController = require("../controller/pdfController");

// Generate filled PDF
router.post("/generate", pdfController.generatePDF);

module.exports = router;
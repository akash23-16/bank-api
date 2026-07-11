const fs = require("fs");
const path = require("path");
const { PDFDocument } = require("pdf-lib");
const fieldMapper = require("../utils/mapping");

const generatePDF = async (data) => {
    try {
        // PDF template path
        const templatePath = path.join(
            __dirname,
            "..",
            "templates",
            "Account Opening Form.pdf"
        );

        // Read PDF
        const existingPdfBytes = fs.readFileSync(templatePath);

        // Load PDF
        const pdfDoc = await PDFDocument.load(existingPdfBytes);

        // Get form
        const form = pdfDoc.getForm();

       Object.entries(fieldMapper).forEach(([key, fieldName]) => {
    form.getTextField(fieldName).setText(data[key] || "");
});
        // Make PDF non-editable
        form.flatten();

 // Save PDF
const pdfBytes = await pdfDoc.save();

// Generate unique file name
const fileName = `AccountOpening_${Date.now()}.pdf`;

// Create generated folder if it doesn't exist
const generatedDir = path.join(__dirname, "..", "generated");

if (!fs.existsSync(generatedDir)) {
    fs.mkdirSync(generatedDir, { recursive: true });
}

// Output path
const outputPath = path.join(generatedDir, fileName);

// Write PDF
fs.writeFileSync(outputPath, pdfBytes);

console.log("PDF saved to:", outputPath);
console.log("File exists:", fs.existsSync(outputPath));

// Base URL
const baseUrl = process.env.BASE_URL;

// Return download URL
return {
    fileName,
    downloadUrl: `${baseUrl}/generated/${fileName}`
};

// https://bank-api-3h5j.onrender.com <== render url

    } catch (error) {
        throw error;
    }
};

module.exports = {
    generatePDF,
};
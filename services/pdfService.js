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
        // Output path
        const outputPath = path.join(
            __dirname,
            "..",
            "generated",
            fileName
        );

        fs.writeFileSync(outputPath, pdfBytes);

        return `http://localhost:3000/generated/${fileName}`;

    } catch (error) {
        throw error;
    }
};

module.exports = {
    generatePDF,
};
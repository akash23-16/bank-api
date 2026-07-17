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

        // Create generated folder
        const generatedDir = path.join(process.cwd(), "generated");

        console.log("Generated Dir:", generatedDir);

        if (!fs.existsSync(generatedDir)) {
            fs.mkdirSync(generatedDir, { recursive: true });
            console.log("Generated folder created.");
        }

        const outputPath = path.join(generatedDir, fileName);

        console.log("Output Path:", outputPath);

        fs.writeFileSync(outputPath, pdfBytes);

        console.log("PDF saved successfully.");

        const baseUrl = process.env.BASE_URL;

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
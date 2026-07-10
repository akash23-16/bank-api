const pdfService = require("../services/pdfService");

const generatePDF = async (req, res) => {
  try {
    const formData = req.body;

    const fileUrl = await pdfService.generatePDF(formData);

    return res.status(200).json({
      success: true,
      message: "PDF generated successfully.",
      downloadUrl: fileUrl,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  generatePDF,
};
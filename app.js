require("dotenv").config();
const cors = require("cors");

const express = require("express");
const path = require("path");

const pdfRoutes = require("./routes/pdfRoute");

const app = express();
app.use(cors());
app.use(express.json());

// PDF API
app.use("/api/pdf", pdfRoutes);

// Generated PDFs
app.use(
  "/generated",
  express.static(path.join(__dirname, "generated"))
);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
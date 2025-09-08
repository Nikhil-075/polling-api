require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const pollRoutes = require("./routes/pollRoutes");
const { swaggerUi, swaggerSpec } = require("./swagger/swagger");
const errorHandler = require("./middleware/errorHandler");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Database Connection
connectDB();

// Root route (Homepage)
app.get("/", (req, res) => {
  res.send(
    `Welcome to Polling API! 🚀<br>
     Visit <a href="/api-docs" target="_blank">Swagger Docs</a> to explore endpoints.`
  );
});

// API Routes
app.use("/api", pollRoutes);

// Swagger Docs (adjust servers for live Render URL)
if (swaggerSpec && swaggerSpec.servers) {
  swaggerSpec.servers = [
    { url: `https://polling-api-rnnz.onrender.com` } // Live server URL
  ];
}
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Error Handler
app.use(errorHandler);

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
  console.log(`📖 Swagger docs: http://localhost:${PORT}/api-docs`);
});

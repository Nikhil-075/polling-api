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

// Routes
app.use("/api", pollRoutes);

// Swagger Docs
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.get("/", (req, res) => {
  res.send(
    'Welcome to Polling API! Visit <a href="/api-docs">Swagger Docs</a> to explore endpoints.'
  );
});

// Error Handler
app.use(errorHandler);

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Swagger docs: http://localhost:${PORT}/api-docs`);
});
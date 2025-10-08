const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config(); // for environment variables (optional)


// Create express app
const app = express();
var cors = require('cors')
app.use(cors());
const PORT = process.env.PORT || 5000;     

// Middleware to parse JSON
app.use(express.json());

// MongoDB connection
const MONGO_URI = process.env.MONGO_URI;

mongoose
  .connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log("✅ MongoDB connected successfully");
  })
  .catch((err) => {
    console.error("❌ MongoDB connection failed:", err.message);
  });



 
//Available routes

app.use('/api/auth',require('./routes/auth'));
app.use('/api/notes',require('./routes/notes'));

// Start server
app.listen(PORT, () => {
  console.log(`🚀 iNotebook running on http://localhost:${PORT}`);
});

     
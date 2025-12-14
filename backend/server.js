const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const rateLimiter = require("./middleware/rateLimit");

const app = express();
app.use(cors());
app.use(express.json());
app.use(rateLimiter);

mongoose.connect(process.env.MONGODB_URL || "mongodb://localhost:27017/voiceofindia")
  .then(() => console.log("MongoDB connected"));

app.use("/api/ideas", require("./routes/ideas"));
app.use("/api/vote", require("./routes/vote"));
app.use("/api/admin", require("./routes/admin"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
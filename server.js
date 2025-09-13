const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const authRoutes = require("./routes/auth");
const loggerMiddleware = require("./middleware/logger");

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.use(loggerMiddleware);

app.use("/api/auth", authRoutes);

app.get("/", (req, res) => res.json({ message: "Welcome to JWT auth API" }));

const port = process.env.PORT || 4000;
app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});

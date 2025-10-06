const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const authRoutes = require("./route/authRoutes");
const cors=require("cors")

dotenv.config();

const app = express();

//middleware
app.use(express.json());
app.use(cors())
//route
app.use("/api/auth", authRoutes);
const PORT = process.env.PORT || 5000;
const DB_URL = process.env.MONGO_URL;

const protect = require("./middleware/authMiddleware");
app.get("/api/profile", protect, (req, res) => {
  res.json({ message: "welcome to profile", user: req.user });
});

mongoose
  .connect(DB_URL, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("DB Connected"))
  .catch((err) => console.log("error in connecting db", err));

app.listen(PORT, () => {
  console.log(`Server running at ${PORT}`);
});

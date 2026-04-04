const express = require("express");
const cors = require("cors");
const aiRoutes = require("./aiRoutes"); 
const pool = require("./db");
const authRoutes = require("./authRoutes");
const savedRoutes = require("./savedRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/saved-news", savedRoutes);

if (typeof aiRoutes === 'function' || (aiRoutes && Object.keys(aiRoutes).length > 0)) {
    app.use("/api", aiRoutes);
} else {
    console.error("ERROR!");
}
app.get("/", (req, res) => {
  res.send("API is running");
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});


pool.query("SELECT NOW()", (err, res) => {
  if (err) {
    console.error("DB ERROR:", err);
  } else {
    console.log("DB Connected:", res.rows);
  }
});
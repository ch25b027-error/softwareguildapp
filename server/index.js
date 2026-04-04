const express = require("express");
const cors = require("cors");
const aiRoutes = require("./aiRoutes"); 

const app = express();

app.use(cors());
app.use(express.json());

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
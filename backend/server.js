const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors()); // Allow extension to call this API
app.use(express.json());

app.post("/save", async (req, res) => {
  const { data } = req.body;
  // Save to MongoDB here
  res.json({ success: true });
});

app.listen(3000, () => console.log("Server running on port 3000"));

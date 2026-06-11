const express = require("express");
const app = express();
const PORT = process.env.PORT || 5000;
const cors = require("cors");
app.use(express.json());
app.use(cors());
const path = require("path");
const fs = require("fs");
const { v4: uuidv4 } = require("uuid");

const dataEntrydir = path.join(__dirname, "Data");

if (!fs.existsSync(dataEntrydir)) {
  fs.mkdir(dataEntrydir, (err) => {
    if (err) {
      console.error("failed to make a directory");
    } else {
      console.error("directory Created");
    }
  });
} else {
  console.log("Directory already there");
}
app.post("/submit", (req, res) => {
  console.log("📩 Received data:", req.body);
  const data = JSON.stringify(req.body, null, 2);

  const fileName = `submission_${uuidv4()}.txt`;
  fs.writeFile(path.join(dataEntrydir, fileName), data, (err) => {
    if (err) {
      console.log("failed to write", err);
    } else {
      res.status(200).json({ message: "Data received successfully" });
    }
  });
});

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});

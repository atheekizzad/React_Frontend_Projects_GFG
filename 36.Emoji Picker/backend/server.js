const express = require("express");
const app = express();
const cors = require("cors");
const { v4: uuidv4 } = require("uuid");
const PORT = process.env.PORT || 4700;
const fs = require("fs");
const path = require("path");
const storageDirectory = path.join(__dirname, "ReceivedMsg");
app.use(cors());
app.use(express.json());
if (!fs.existsSync(storageDirectory)) {
  fs.mkdir(storageDirectory, (err) => {
    if (err) {
      console.log("Failed to make Directory");
    } else {
      console.log("directory Created");
    }
  });
} else {
  console.log("Directory already there");
}

app.post("/", (req, res) => {
  console.log("📩 Received data:", req.body.message);
  const data = uuidv4() + req.body.message + "\n";
  console.log(data);
  const fileName = "msg.txt";
  fs.appendFile(path.join(storageDirectory, fileName), data, (err) => {
    if (err) {
      console.log("failed to Write", err);
    } else {
      res
        .status(200)
        .json({ message: "Data write Succesfully on the msg.txt File" });
    }
  });
});

app.listen(PORT, () => {
  console.log(`Server Running on ${PORT}`);
});

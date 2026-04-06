const express = require("express");
const bodyParser = require("body-parser");
const { connectDB } = require("./db");
const studentRoutes = require("./routes/studentRoutes");

const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({ extended: true }));

app.use("/", studentRoutes);

connectDB().then(() => {
  app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
  });
});
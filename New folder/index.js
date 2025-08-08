require("dotenv").config();
const express = require("express");
const app = express();
const db = require("./config/dbconnect");
const router = require("./routers/userrouters");
const productrouter = require("./routers/productrouter");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const port = 3333;
const hostName = "127.0.0.1";

app.use(express.json());
app.use(cookieParser());

app.use(cors());

app.use("/api/v1", productrouter);

app.use("/api/v1", router);

app.get("/", (req, res) => {
  res.send("hello world");
});

db().then(() => {
  console.log("Database connected successfully");

  app.listen(port, hostName, () => {
    console.log(`Server is running on http://${hostName}:${port}`);
  });
});

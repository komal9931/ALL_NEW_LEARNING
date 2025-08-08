require("dotenv").config();
const express = require("express");
const app = express();
const db = require("./config/connec");
const router = require("./routers/libraryrouter");
const cors = require("cors");

const port = 7777;
const hostname = "127.0.0.1";

app.use(express.json());
app.use(cors());

app.use("/api/library", router);

db().then(() => {
  console.log("db connected");
  app.listen(port, hostname, () => {
    console.log(`server is ruuning on http://${hostname}:${port}`);
  });
});

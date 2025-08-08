const express = require("express");
const app = express();
const port = 3333;
const hostname = "127.0.0.1";

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: false }));
app.use(express.static("public"));
// app.set("views", path.join(__dirname, "views"));

app.get("/", (req, res) => {
  res.json({
    message: "get aall the data ",
  });
});

app.get("/about", (req, res) => {
  res.render("about", {
    name: "pankaj",
  });
});
app.get("/form", (req, res) => {
  res.render("form", { message: null });
});
app.post("/submit", (req, res) => {
  const { productName, description } = req.body;
  const message = `Product Name: ${productName}, Description: ${description}`;
  res.render("form", { message: message });
});
app.listen(port, hostname, () => {
  console.log(`server is runnig on http://${hostname}:${port}`);
});

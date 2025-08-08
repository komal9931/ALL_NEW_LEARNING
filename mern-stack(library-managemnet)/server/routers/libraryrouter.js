const express = require("express");
const {
  getallbook,
  createbook,
  deleteBook,
  updatedbook,
} = require("../controllers/libraraycontrollers");
const router = express.Router();

router.get("/", getallbook);
router.post("/createbook", createbook);
router.delete("/deleteBook/:id", deleteBook);
router.put("/updatedbook/:id", updatedbook);

module.exports = router;

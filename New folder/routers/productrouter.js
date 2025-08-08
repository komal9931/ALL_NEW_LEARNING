const express = require("express");
const {
  AdmincreateProduct,
  getAllProduct,
  updateproduct,
  deleteproduct,
} = require("../controllers/productcontrollers");
const { userAuth, authorizeRoles } = require("../middleware/auth");
const router = express.Router();

router.post(
  "/admin/createproduct",
  userAuth,
  authorizeRoles("admin"),
  AdmincreateProduct
);
router.get("/getallproducts", userAuth, getAllProduct);

router.patch(
  "/updateproduct/:productid",
  userAuth,
  authorizeRoles("admin"),
  updateproduct
);

router.delete(
  "/deleteproduct/:productid",
  userAuth,
  authorizeRoles("admin"),
  deleteproduct
);

module.exports = router;

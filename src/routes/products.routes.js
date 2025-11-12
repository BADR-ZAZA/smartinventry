// src/routes/products.routes.js
const express = require("express");
const router = express.Router();

const productsController = require("../controllers/products.controller");
const validate = require("../validators/validate");
const { productSchema } = require("../validators/product.validator");
const auth = require("../middlewares/auth");
const authorize = require("../middlewares/authorize");

// Création de produit protégée + validée
router.post(
  "/",
  auth,
  authorize("admin"),
  validate(productSchema),
  productsController.createProduct
);

module.exports = router;
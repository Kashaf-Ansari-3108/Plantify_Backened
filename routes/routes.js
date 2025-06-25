const express = require("express");
const router = express.Router();
const authControllers = require("../controllers/authControllers");
const cartControllers = require("../controllers/cartControllers");
const favControllers = require("../controllers/favControllers");
const orderControllers = require("../controllers/orderControllers");
const productControllers = require("../controllers/productController");
const userControllers = require("../controllers/userControllers");

router.get("/sample", (req, res) => {
  res.send("API HITT....!");
});

router.post("/signup", authControllers.signUp);
router.post("/login", authControllers.login);
router.get("/user/:id", userControllers.getOne);
router.get("/products", productControllers.get);
router.get("/products/:id", productControllers.getOneProduct);
router.post("/products", productControllers.post);
router.delete("/products/:id", productControllers.delete);
router.put("/products", productControllers.update);
router.post("/cart", cartControllers.post);
router.put("/cart", cartControllers.update);
router.get("/cart/:id", cartControllers.getCart);
router.delete("/cart", cartControllers.deleteFromCart);
router.post("/order", orderControllers.post);
router.get("/order/:id", orderControllers.getOrder);
router.post("/favourite", favControllers.post);
router.put("/favourite", favControllers.update);
router.get("/favourite/:id", favControllers.getFav);
router.delete("/favourite", favControllers.deleteFromFav);

module.exports = router;

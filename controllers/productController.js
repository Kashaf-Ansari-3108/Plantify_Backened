const productModel = require("../models/productSchema");

const productControllers = {
  get: (req, res) => {
    productModel.find({}, (error, products) => {
      if (error) {
        console.log(error, "error");
        res.json({
          message: "Something went wrong!",
        });
      } else {
        res.json({
          message: "Available Products",
          products,
        });
      }
    });
  },

  getOneProduct: (req, res) => {
    const productId = req.params.id;

    productModel.findById(productId, (error, product) => {
      if (error) {
        console.log(error, "error");
        res.status(500).json({
          message: "Something went wrong!",
        });
      } else if (!product) {
        res.status(404).json({
          message: "Product not found!",
        });
      } else {
        res.json({
          message: "Product retrieved successfully",
          product,
        });
      }
    });
  },

  post: (req, res) => {
    const { name, price, size, category, bio, image } = req.body;
    if (!name || !price || !size || !category || !bio || !image) {
      res.json({ message: "Requried Fields are missing." });
      return;
    }
    const objToSend = {
      name,
      price,
      size,
      category,
      bio,
      image,
    };
    console.log(objToSend, "objToSend");

    productModel.create(objToSend, (error, data) => {
      if (error) {
        console.log(error, "error");
        res.json({
          message: "SomeThing Went Wrong!",
        });
      } else {
        res.json({
          message: "product successfully added!",
          data: data,
          status: true,
        });
      }
    });
  },
  delete: (req, res) => {
    const { id } = req.params;
    productModel.findByIdAndDelete(id, (error, data) => {
      if (error) {
        console.log(error, "error");
        res.json({
          message: "SomeThing Went Wrong!",
        });
      } else {
        res.json({
          message: "product successfully deleted!",
          data: data,
          status: true,
        });
      }
    });
  },
  update: (req, res) => {
    const { _id, name, price, size, category, bio, image } = req.body;
    productModel.findByIdAndUpdate(
      _id,
      { name, price, size, category, bio, image },
      { new: true },
      (error, data) => {
        if (error) {
          console.log(error, "error");
          res.json({
            message: "SomeThing Went Wrong!",
          });
        } else {
          res.json({
            message: "product successfully updated!",
            data: data,
            status: true,
          });
        }
      }
    );
  },
};
module.exports = productControllers;

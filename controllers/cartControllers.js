const cartModel = require('../models/cartSchema');

const cartControllers = {
    post:(req, res) => {
        const {userId , products } = req.body;
        if (!userId || !products ) {
          res.json({ message: "Requried Fields are missing." });
          return;
        }
        const objToSend = {
            userId, products
        };
        console.log(objToSend, "objToSend");
        cartModel.findOne({userId},(error,data)=>{
            if (error) {
                console.log(error, "error");
                res.json({
                  message: "Something went wrong!",
                });
            }
                else{
                    console.log(data);
                    if(data){
                        res.json({
                            message: "Cart already exist!",
                          });
                    }
                    else{
                        cartModel.create(objToSend, (error, data) => {
                            if (error) {
                              console.log(error, "error");
                              res.json({
                                message: "SomeThing Went Wrong!",
                              });
                            } else {
                              res.json({
                                message: "cart succesfully created!",
                                data: data,
                                status: true,
                              });
                            }
                          });
                    }
                }
        })
        
      },
      update: (req, res) => {
        const { userId, product } = req.body;
        cartModel.findOne({ userId }, (error, data) => {
          if (error) {
            console.log(error, "error");
            res.json({
              message: "SomeThing Went Wrong!",
            });
          } else {
            console.log(data, 'main');
            const { products } = data;
            console.log(products, 'products');
            let productExists = false;
            products.map((val) => {
              if (val._id == product._id) {
                console.log(val, 'product in array');
                productExists = true;
              }
            });
            if (!productExists) {
              cartModel.updateOne(
                { userId },
                { $push: { products: product } },
                { new: true },
                (error, data) => {
                  if (error) {
                    console.log(error, "error");
                    res.json({
                      message: "SomeThing Went Wrong!",
                    });
                  } else {
                    res.json({
                      message: "product added to cart!",
                      data: data,
                      status: true,
                    });
                  }
                }
              );
            } else {
              res.json({
                message: "Product already in your cart!",
              });
            }
          }
        });
      },
      getCart: (req, res) => {
        const { id } = req.params;
        cartModel.findOne({ userId:id }, (error, data) => {
          if (error) {
            console.log(error, "error");
            res.json({
              message: "Something went wrong!",
            });
          } else {
            const { products } = data;
            res.json({
              message: "Products in cart retrieved successfully!",
              data: products,
              status: true,
            });
          }
        });
      },
      deleteFromCart: (req, res) => {
         const uid = req.query.uid
         const pid = req.query.pid
         console.log(uid,pid);
       
        cartModel.findOneAndUpdate(
          { userId:uid },
          { $pull: { products: { _id: pid } } },
          { new: true },
          (error, data) => {
            if (error) {
              console.log(error, "error");
              res.json({
                message: "Something went wrong!",
              });
            } else {
              res.json({
                message: "Product deleted from cart successfully!",
                data: data,
                status: true,
              });
            }
          }
        );
      },
      
}

module.exports = cartControllers;
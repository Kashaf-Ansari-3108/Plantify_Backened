const orderModel = require('../models/orderSchema');
const cartModel = require('../models/cartSchema')

const orderControllers = {
    post:(req, res) => {
        const {userId, order , amount , status  } = req.body;
        console.log(req.body);
        if (!userId || !order ||  !amount  || !status  ) {
          res.json({ message: "Requried Fields are missing." });
          return;
        }
        const objToSend = {
            userId,
            order,
            amount,
            status,
        };
        console.log(objToSend, "objToSend");
      
        orderModel.create(objToSend, (error, data) => {
            if (error) {
              console.log(error, "error");
              res.json({
                message: "Something went wrong!",
              });
            } else {
              cartModel.findOneAndUpdate(
                { userId: userId },
                { products: [] },
                { new: true },
                (error, cartData) => {
                  if (error) {
                    console.log(error, "error");
                    res.json({
                      message: "Something went wrong while emptying the cart!",
                    });
                  } else {
                    res.json({
                      message: "Order placed and cart emptied successfully!",
                      data: data,
                      cartData:cartData,
                      status: true,
                    });
                  }
                }
              );
            }
          });
          
      },
      getOrder: (req, res) => {
        const { id } = req.params;
        orderModel.find({ userId:id }, (error, data) => {
          if (error) {
            console.log(error, "error");
            res.json({
              message: "Something went wrong!",
            });
          } else {
           res.json({
              message: "Orders retrieved successfully!",
              data: data,
              status: true,
            });
          }
        });
      }
}

module.exports = orderControllers;

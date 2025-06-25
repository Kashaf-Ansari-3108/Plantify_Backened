const mongoose = require('mongoose');
const cartSchema = mongoose.Schema({
    userId:{
        type:String,
        required:true,
    },
    products:{
        type: Array,
        required:true
    },
    created_on: {
        type: Date,
        default: Date.now,
      }
})

const cartModel = mongoose.model('cart',cartSchema);
module.exports = cartModel;
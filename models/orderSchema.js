const mongoose = require('mongoose');
const orderSchema = mongoose.Schema({
    userId:{
        type:String,
        required:true,
    },
    order:{
        type: Array,
        required:true
    },
    amount:{
        type: Number,
        required:true
    },
    created_on: {
        type: Date,
        default: Date.now,
    },
    status:{
        type:String,
        required:true,
    }

})

const orderModel = mongoose.model('order',orderSchema);
module.exports = orderModel;
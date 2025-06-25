const mongoose = require('mongoose');
const favSchema = mongoose.Schema({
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

const favModel = mongoose.model('fav',favSchema);
module.exports = favModel;
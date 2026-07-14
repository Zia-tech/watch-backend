
const mongoose = require('mongoose');

const watchSchema = new mongoose.Schema({
    watchName: {
        type: String,
        required: true,
    },
    brand: {
        type: String,
        required: true,
    },
    modelYear: {
        type: Number,
        required: true,
    },
    price: {
        type: Number,
        required: true,
    },
    type: {
        type: String,
        required: true,
    },
    dialColor: {
        type: String,
        required: true,
    },
    strapMaterial: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    
});
module.exports= mongoose.model('Watch',watchSchema);
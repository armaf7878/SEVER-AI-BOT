const {default: mongoose} = require('mongoose');
const Schema = mongoose.Schema;

const User = new Schema({
    user_name:{
        type: String,
        required: true
    },
    user_weight:{
        type: String
    },
    user_height:{
        type: String
    },
    face:{
        embedding:{
            type:[Number],
            required: true
        },
        model:{
            type: String,
            default: 'arcface-r100'
        },
        dimension:{
            type: Number,
            required: true
        }
    },
    
}, {
    timestamps: true
});

module.exports = mongoose.model("User", User);
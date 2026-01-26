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
        }
    },
    
}, {
    timestamps: true
})
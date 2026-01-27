const{default:mongoose} = require('mongoose');
const Schema = mongoose.Schema;

const Conversation = new Schema({
    user_id:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        unique: true
    },

    conversation:{
        type:[{
            role:{
                type: String,
                enum: ["user", "assistant"],
                required: true,
            },
            content:{
                type: String,
                required: true
            }
        }],
        required: true
    }
},{ 
    timestamps: true
})

module.exports = mongoose.model("Conversation", Conversation)
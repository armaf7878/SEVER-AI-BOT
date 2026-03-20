const axios = require('axios');
const formdata = require('form-data');
const Conversation = require('../models/conversation');
class audioController{
    async receive(req, res){
        if(!req.file){
            return res.status(400).json({error: "Audio Not Receive !"});
        }
        const audioBuffer = req.file.buffer;
        console.log(audioBuffer)
        const form = new formdata();
        form.append("audio", audioBuffer, {
            filename: req.file.originalname,
            contentType: req.file.mimetype
        });
        try{
            const old_conversation = await Conversation.findOne({user_id: "6977872b97f49f6380b8c517"})

            if(old_conversation){
                const cleanConversation = old_conversation.conversation.map(m => ({

                    role: m.role,
                    content: m.content
                }));
                console.log("CLEAN COVERASATION:", cleanConversation);
                form.append("conversation", JSON.stringify(cleanConversation))
            }
        }
        catch(error){
            return res.status(500).json(error);
        }
        console.log("Come Here! 1 ")
        try {
            console.log(form);
            const response = await axios.post(process.env.MICRO_SPEECH, form, {headers: form.getHeaders()});
            if(response){
                await Conversation.updateOne(
                    {user_id: "6977872b97f49f6380b8c517"},
                    {
                        $push:{
                            conversation:response.data.conversation
                        }
                    },
                    {upsert: true}
                )
            }
            return res.json(response.data)
        } catch (error) {
            console.log("Come Here! ")
            if(error.status == 404){
                return res.status(404).json({error: "No Voice Detect"});
            }
            return res.status(500).json(error);
        }
    }
};  

module.exports = new audioController();
const axios = require("axios");
const formData = require('form-data');
const User = require('../models/user');
class authenticatedController{
    //[POST] - /authenticated/owner
    async login(req, res){
        if(!req.file){
            return res.status(400).json({error: "Image Not Receive !"});
        }

        const imageBuffer = req.file.buffer;

        const form = new formData();
        form.append("image", imageBuffer, {
            filename:req.file.originalname,
            contentType: req.file.mimetype
        });
        let response
        try {
            const response1 =  await axios.post('https://062c6m3q-8000.asse.devtunnels.ms/micro-service/embedding', form, {headers: form.getHeaders()});
            response = response1
        } catch (error) {
            return res.json({error: "Không phát hiện khuôn mặt người !"})
        }
        

        
        const result = await User.aggregate([
            {
                $vectorSearch:{
                    index: "chatbot_index",
                    path: "face.embedding",
                    queryVector: response.data.embedding,
                    numCandidates: 100,
                    limit: 1
                }
            },
            {
                $project:{
                    user_name: 1,
                    face: 1,
                    score: {$meta: "vectorSearchScore"}
                }
            }
        ]);

        if (result.length === 0 || result[0].score < 0.65) {
            return res.status(401).json({ error: "Không có khuôn mặt khớp" });
        }

        return res.json({matchedUser: result[0], similarity :  result[0].score})
        
    };

    async register(req, res){
        if(!req.file){
            return res.status(400).json({error: "Image Not Receive !"});
        }

        const imageBuffer = req.file.buffer;
        const form = new formData();
        form.append("image", imageBuffer, {
            filename: req.file.originalname,
            contentType: req.file.mimetype
        });

        const response = await axios.post('https://062c6m3q-8000.asse.devtunnels.ms/micro-service/embedding', form, { headers: form.getHeaders()});
        
        const user = new User({
            user_name: "Hồ Công Hiếu",
            user_weight: "70kg",
            user_height: "1m65",
            face: response.data
        })

        await user.save()
        .then((saved) => res.json({message:"Saved Owner", data: saved}))
        .catch((err) => res.status(500).json({error: err.message}))

    };
}

module.exports = new authenticatedController();
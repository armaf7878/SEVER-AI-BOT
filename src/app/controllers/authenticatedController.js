const axios = require("axios");
const formData = require('form-data');
const User = require('../models/user');
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
dotenv.config();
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
        let response;
        try {
            const response1 =  await axios.post(process.env.MICRO_EMBEDDING, form, {headers: form.getHeaders()});
            response = response1
        } catch (error) {
            if(error.status == 404 ){
                return res.status(404).json({error: "Không Phát Hiện Mặt Người"});
            }
            if(error.status == 415){
                return res.status(415).json({error: "Gửi Sai Định Dạng Ảnh"});
            }
            else{
                return res.status(400).json({error: error.message} )
            }
            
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

        if (result.length === 0 || result[0].score < 0.75) {
            return res.status(401).json({ error: "Không có khuôn mặt khớp"});
        }
        const accessToken = jwt.sign({
            id: result[0]._id
        },
            process.env.JWT_ACCESS_KEY,
            {expiresIn: "10h"}
        )
        return res.json({ similarity :  result[0].score, message: `Chào ông chủ ${result[0].user_name}`, token: accessToken})
        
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

        const response = await axios.post(process.env.MICRO_EMBEDDING, form, { headers: form.getHeaders()});
        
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
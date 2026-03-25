const formData = require('form-data');
const axios = require('axios');
const { response } = require('express');
class guardController{
    async detect(req, res){
        if(!req.file){
            return res.status(400).json({error: "Image Not Receive !"});
        };
        const imageBuffer = req.file.buffer;
        
        const form = new formData();
        form.append("image", imageBuffer, {
            filename:req.file.originalname,
            contentType: req.file.mimetype
        });

        try {
            const response =  await axios.post(process.env.MICRO_GUARD, form, {headers: form.getHeaders()});
             res.json(response.data);
        } catch (error) {
            return res.status(400).json({error: error.message} )
        }        
    };

    test(req, res){
        res.json('hello word')
    }

};
module.exports = new guardController();
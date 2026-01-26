
class authenticatedController{
    //[POST] - /authenticated/owner
    owner(req, res){
        return res.json({message: "Checking Embedding..."});
    }
}

module.exports = new authenticatedController();
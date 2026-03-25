const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
dotenv.config();

class verifiedAccount{

    verifiedToken(req, res, next){
        const authHeader = req.headers.token;
        if (!authHeader) {
            console.log("No auth header!");
            return res.status(401).json({ err: "You are not authenticated!" });
        }
        
        const token = authHeader.split(' ')[1];

        jwt.verify(token, process.env.JWT_ACCESS_KEY, (err, user) =>{
            if (err) {
                console.log("JWT verify error:", err.message);
                return res.status(403).json({ err: "Token is not valid!" });
            }
            console.log("User decoded:", user);
            req.user = user;
            next();
        });
    };
};
module.exports = new verifiedAccount();
const authenticatedRoute = require('./authenticatedRoute');

function route(app){
    app.use('/authenticated', authenticatedRoute)
}
module.exports = route;
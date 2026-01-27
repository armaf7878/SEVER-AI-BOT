const authenticatedRoute = require('./authenticatedRoute');
const audioRoute = require('./audioRoute');
function route(app){
    app.use('/authenticated', authenticatedRoute);
    app.use('/audio', audioRoute);
}
module.exports = route;
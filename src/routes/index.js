const authenticatedRoute = require('./authenticatedRoute');
const audioRoute = require('./audioRoute');
const guardRoute = require('./guardRoute');
function route(app){
    app.use('/authenticated', authenticatedRoute);
    app.use('/audio', audioRoute);
    app.use('/guard_mode', guardRoute);
}
module.exports = route;
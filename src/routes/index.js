const authenticatedRoute = required('./authenticatedRoute');

function route(app){
    app.use('/authenticated', authenticatedRoute)
}
module.exports = route;
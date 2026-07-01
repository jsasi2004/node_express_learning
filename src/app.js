const express = require('express');
const path = require('path');
const app = express();
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('../swagger.json');
const routeHandler = require('./middlewares/routeHandler.middleware');


const notesRoute = require('./routes/notes.route');
const errorHandler = require('./middlewares/error.middleware');

app.use(express.text());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));
app.use('/notes', routeHandler,notesRoute);



app.use('/api-docs',swaggerUi.serve,swaggerUi.setup(swaggerDocument,{explorer:true}));

app.get("/swagger.json", (req, res) => {
  res.json(swaggerDocument);
});
// Global Error Handler
app.use(errorHandler);

module.exports = app;

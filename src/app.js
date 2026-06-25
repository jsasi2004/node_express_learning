const express = require('express');
const path = require('path');
const usersRoute = require('./routes/users.routes');
const bodyRoute = require('./routes/body.routes');

const app = express();

app.use(express.text());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

app.get('/', async (req, res) => {
    res.json({ "name": "Sashank" });
});

app.get('/hello', async (req, res) => {
    res.status(200).sendFile(path.join(__dirname, '../public/hello.html'));
});

app.use('/users', usersRoute);
app.use('/body', bodyRoute);

module.exports = app;

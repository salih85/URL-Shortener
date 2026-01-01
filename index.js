require('dotenv').config();

const express = require('express');
const app = express();

app.set('view engine', 'ejs');
app.set('views','./views');
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static('static'));

const connectDB = require('./config/db');

const urlRoutes = require('./routes/url');
app.use('/', urlRoutes);

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log("server started at port",port);
  connectDB();
});
const mongoose = require('mongoose');

const urlSchema = new mongoose.Schema({
  url: String,
  shortId: String
});

module.exports = mongoose.model('Url', urlSchema);

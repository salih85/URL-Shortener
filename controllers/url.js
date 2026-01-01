const Admin = require('../models/url');

exports.geturlPage = async (req, res) => {
  try {
    const data = await Admin.find();
    res.render('url', { data });
  } catch (err) {
    console.log(err);
    res.redirect('/');
  }
};

exports.addData = async (req, res) => {
  try {
    let { url, shortId } = req.body;

    await Admin.create({ url, shortId });
    res.redirect('/');

  } catch (err) {
    console.log(err);
    res.redirect('/');
  }
};


exports.redirectUrl = async (req, res) => {
  const { shortId } = req.params;
  const data = await Admin.findOne({ shortId });

  if (!data) {
    return res.send("Short URL not found");
  }

  res.redirect(data.url);
};




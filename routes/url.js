const express = require('express');
const {geturlPage,addData,redirectUrl} = require('../controllers/url');

const router = express.Router();

router.get('/', geturlPage);
router.post('/add', addData);
router.get('/:shortId', redirectUrl);

module.exports = router;

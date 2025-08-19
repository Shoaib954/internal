var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'invento -track md shoaib 23EG107D42' });
});

module.exports = router;

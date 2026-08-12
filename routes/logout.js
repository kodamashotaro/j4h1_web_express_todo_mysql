const express = require('express');
const router = express.Router();

router.get('/', function (req, res, next) {
  req.logout(function(err) {
    if (err) { return next(err); }
    req.session = null; // ← セッション（Cookie）を完全に削除
    res.redirect("/signin"); // ログアウト後にサインイン画面へ移動
  });
});

module.exports = router;
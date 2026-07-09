const express = require('express');
const router = express.Router();
const knex = require('../db/knex');

router.get('/', (req, res) => {
  knex("tasks")
    .select("*")
    .then((results) => {
      res.render('index', {
        title: 'ToDo App',
        todos: results
      });
    })
    .catch((err) => {
      console.error(err);
    });
});

router.post('/', (req, res) => {
  const todo = req.body.add;

  knex("tasks")
    .insert({
      user_id: 1,
      content: todo
    })
    .then(() => {
      res.redirect('/');
    })
    .catch((err) => {
      console.error(err);
    });
});

module.exports = router;
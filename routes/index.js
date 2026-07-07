const express = require('express');
const router = express.Router();

let todos = [];

router.get('/', (req, res) => {
  res.render('index', { title: 'ToDo App', todos: todos });
});

router.post('/', (req, res) => {
  const todo = req.body.add;
  todos.push(todo);
  res.redirect('/');
});

module.exports = router;

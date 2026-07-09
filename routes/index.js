const express = require('express');
const router = express.Router();
const mysql = require('mysql');

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'password',
  database: 'todo_app'
});

router.get('/', (req, res) => {
  connection.query(
    'select * from tasks;',
    (error, results) => {
      console.log(error);

      res.render('index', {
        title: 'ToDo App',
        todos: results
      });
    }
  );
});

router.post('/', (req, res) => {
  const todo = req.body.add;

  connection.query(
    `insert into tasks (user_id, content)
     values (1, '${todo}');`,
    (error, results) => {
      console.log(error);
      res.redirect('/');
    }
  );
});

module.exports = router;
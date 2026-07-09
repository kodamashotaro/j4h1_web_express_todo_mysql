module.exports = {
  development: {
    client: "mysql",
    connection: {
      database: "todo_app",
      user: "root",
      password: "password"
    },
    pool: {
      min: 2,
      max: 10
    }
  }
};
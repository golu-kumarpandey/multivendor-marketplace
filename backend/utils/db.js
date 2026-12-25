const { Sequelize } = require("sequelize");
const mysql = require("mysql2");

const db = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: "localhost",
    dialect: "mysql",
    logging: false,
  },
);

const syncDb = async () => {
  try {
    await db.sync({
      force: false,
    });
    console.log("database sync successfully");
  } catch (err) {
    console.log("sync err", err.message);
  }
};

const inilizeDb = async () => {
  try {
    await db.authenticate();
    console.log("database connected");
    await syncDb();
  } catch (err) {
    console.log("db connect err", err);
  }
};

module.exports = {
  db,
  inilizeDb,
};

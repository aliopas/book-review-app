// models/db.js
import pg from "pg";

const db = new pg.Client({
  user: "postgres",
  host: "localhost",
  database: "Note_book",
  password: "000000",
  port: 5432,
});

db.connect();

export default db;

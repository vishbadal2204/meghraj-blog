import Database from "better-sqlite3";
import path from "path";

const dbPath = path.join(process.cwd(), "database", "meghrajblog.db");

const db = new Database(dbPath);

export default db;
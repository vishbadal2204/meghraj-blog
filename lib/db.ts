import Database from "better-sqlite3";
import fs from "fs";
import path from "path";

const dbDir = path.join(process.cwd(), "database");
fs.mkdirSync(dbDir, { recursive: true });

const dbPath = path.join(dbDir, "meghrajblog.db");
const db = new Database(dbPath);

export default db;
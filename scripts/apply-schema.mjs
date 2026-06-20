import fs from "node:fs";
import { Client } from "pg";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  console.error("DATABASE_URL is required.");
  process.exit(1);
}

const sql = fs.readFileSync("database/schema.sql", "utf8");
const client = new Client({
  connectionString,
  ssl: { rejectUnauthorized: false },
});

try {
  await client.connect();
  await client.query(sql);

  const result = await client.query(`
    select table_name
    from information_schema.tables
    where table_schema = 'public'
    order by table_name
  `);

  console.log("SCHEMA_APPLIED");
  console.log(result.rows.map((row) => row.table_name).join(","));
} catch (error) {
  console.error("SCHEMA_FAILED");
  console.error(error.message);
  process.exitCode = 1;
} finally {
  await client.end().catch(() => {});
}

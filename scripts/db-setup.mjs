import { readFile } from "node:fs/promises";
import pg from "pg";

const client = new pg.Client({ connectionString: process.env.DATABASE_URL });
await client.connect();
try {
  await client.query("BEGIN");
  for (const file of ["sql/schema.sql", "sql/seed.sql"]) {
    await client.query(await readFile(file, "utf8"));
  }
  await client.query("COMMIT");
  console.log("Base de données à jour");
} catch (err) {
  await client.query("ROLLBACK");
  throw err;
} finally {
  await client.end();
}

import { drizzle } from 'drizzle-orm/node-postgres';
// import pg from "pg";

const connectionString = process.env.DATABASE_URL || "postgresql://postgres:postgresM@localhost:5432/expansion_auth";

// const pool = new pg.Pool({
//   connectionString: connectionString,
// });

// export const db = drizzle(pool);
export const db = drizzle(connectionString);

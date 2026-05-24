import { sql } from "drizzle-orm";
import {
    pgTable, 
    varchar, 
    timestamp,
    boolean,
    uuid,
    uniqueIndex,
} from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: uuid('id').default(sql`gen_random_uuid()`).primaryKey().unique(),

  username: varchar({ length: 75 }).notNull().unique(),
  password_hash: varchar({ length: 255 }).notNull(),
  email: varchar({ length: 255 }),

  is_admin: boolean().default(false).notNull(),
  is_enabled: boolean().default(true).notNull(),

  country: varchar({ length: 32 }).default("Cuba").notNull(),

  first_name: varchar({ length: 30 }).notNull(),
  last_name: varchar({ length: 30 }).notNull(),

  updated_at: timestamp().defaultNow().notNull().$onUpdate(() => new Date()),
  created_at: timestamp().defaultNow().notNull(),
}, (table) => ({
  uniqueEmailWhenPresent: uniqueIndex('unique_email_when_present')
    .on(table.email)
    .where(sql`email IS NOT NULL AND email != ''`)
}));

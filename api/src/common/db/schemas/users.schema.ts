import { pgEnum, pgTable, text, timestamp, uuid, varchar } from "drizzle-orm/pg-core";


export const userRoleEnum = pgEnum('user_roles', [
    'PATIENT',
    'DOCTOR',
    'BRAND'
]);
export type UserRole = (typeof userRoleEnum.enumValues)[number];

export const users = pgTable("users", {
    id: uuid('id').defaultRandom().primaryKey(),
    name: varchar('name', { length: 255 }).notNull(),
    email: varchar('email', { length: 255 }).notNull().unique(),
    password: text('password').notNull(),
    role: userRoleEnum('role').default('PATIENT').notNull(),
    joinedAt: timestamp("joined_at", { withTimezone: true }).defaultNow()
});

export const authSessions = pgTable("auth_sessions", {
    id: uuid('id').defaultRandom().primaryKey(),
    token: varchar('token', { length: 50 }).notNull(),
    userId: uuid('user_id')
        .notNull()
        .unique()
        .references(() => users.id),
    issuedAt: timestamp('issued_at', { withTimezone: true }).defaultNow().notNull(),
    expiresAt: timestamp('expires_at', { withTimezone: true }).notNull(),
    maxLifespan: timestamp('max_lifespan', { withTimezone: true }).notNull(),
})


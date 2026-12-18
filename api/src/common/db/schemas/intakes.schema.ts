import { index, pgEnum, pgTable, text, timestamp, unique, uuid, varchar } from "drizzle-orm/pg-core";
import { users } from "./users.schema.js";
import { listings } from "./listings.schema.js";


export const intakeStatusEnum = pgEnum("intake_status", [
    "PENDING",
    "IN_REVIEW",
    "REJECTED",
    "APPROVED"
]);
export const intakes = pgTable("intakes", {
    id: uuid('id').defaultRandom().primaryKey(),
    key: varchar('key', { length: 50 }).notNull().unique(),
    userId: uuid('user_id').references(() => users.id),
    status: intakeStatusEnum('status')
        .default('PENDING')
        .notNull(),
    doctorRemark: text('doctor_remark'),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    submittedAt: timestamp('submitted_at', { withTimezone: true }),
    statusChangedAt: timestamp('status_changed_at', { withTimezone: true }),
}, (t) => [
    index('intakes_created_at_idx').on(t.createdAt)
]);
export type Intake = typeof intakes.$inferSelect;

export const intakeListings = pgTable("intake_listings", {
    id: uuid("id").defaultRandom().primaryKey(),

    intakeId: uuid("intake_id")
        .notNull()
        .references(() => intakes.id),

    listingId: uuid("listing_id")
        .notNull()
        .references(() => listings.id),
}, (table) => [
    unique().on(table.listingId, table.intakeId)
])

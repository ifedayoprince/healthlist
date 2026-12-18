import { jsonb, pgEnum, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { listingDocuments } from "./listings.schema.js";
import { StoredMessage } from "@langchain/core/messages";


export const verdictEnum = pgEnum('verdict', [
    'APPROVED',
    'REJECTED',
    'MANUAL_REVIEW_REQUIRED',
    'UPDATES_REQUIRED'
])
export type VerdictEnum = (typeof verdictEnum.enumValues)[number];

export const researchRun = pgTable('research_runs', {
    id: uuid('id').primaryKey().defaultRandom(),
    messages: jsonb('messages')
        .$type<StoredMessage>()
        .array(),
    documentId: uuid('document_id')
        .notNull()
        .references(() => listingDocuments.researchRunId),
    verdict: verdictEnum('verdict'),
    startedAt: timestamp('started_at', { withTimezone: true })
        .defaultNow()
        .notNull(),
    finishedAt: timestamp('finished_at', { withTimezone: true }).notNull()
});

export const outcomeSeverityEnum = pgEnum('outcome_severity', [
    'HIGH',
    'MODERATE',
    'LOW',
    'INFO'
]);
export type OutcomeSeverity = (typeof outcomeSeverityEnum.enumValues)[number];

export const researchResults = pgTable('run_results', {
    id: uuid('id').primaryKey().defaultRandom(),
    /** The flagged snippet in the original text submitted if any */
    snippet: text('snippet'),
    severity: outcomeSeverityEnum('severity').notNull(),

    /** Detailed breakdown of issue spotted by the agent */
    breakdown: text('breakdown').notNull(),

    /** Summary of the issue */
    summary: text('summary').notNull(),

    brandFeedback: text('brand_feedback'),
    researchRunId: uuid('run_id'),
    addedAt: timestamp('added_at', { withTimezone: true }).notNull().defaultNow(),
    feedbackSubmittedAt: timestamp('feedback_submitted_at', { withTimezone: true })
});

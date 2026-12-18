import { boolean, jsonb, pgEnum, pgTable, text, timestamp, unique, uuid, varchar } from "drizzle-orm/pg-core";
import { users } from "./users.schema.js";


export const assessments = pgTable("assessments", {
    id: uuid('id').defaultRandom().primaryKey(),
    userId: uuid('user_id')
        .notNull()
        .unique()
        .references(() => users.id)
});

export const questionTypesEnum = pgEnum('question_types', [
    "MULTI_SELECT",
    "YES_NO",
    "YES_NO_TEXT",
    "TEXT_LIST"
]);
export type QuestionType = (typeof questionTypesEnum.enumValues)[number];

export const assessmentQuestions = pgTable("assessment_questions", {
    id: uuid('id').defaultRandom().primaryKey(),
    key: varchar('key', { length: 50 }).notNull().unique(),
    question: text('question').notNull(),
    isPreliminary: boolean('is_preliminary').default(false).notNull(),
    isRequired: boolean('is_required').default(false).notNull(),
    type: questionTypesEnum('type').notNull(),
    options: jsonb('options').$type<{
        key: string;
        value: string;
    }[]>()
});

export const assessmentAnswers = pgTable("assessment_answers", {
    id: uuid('id').defaultRandom().primaryKey(),
    assessmentId: uuid('assessment_id')
        .notNull()
        .references(() => assessments.id),
    assessmentQuestionId: uuid('assessment_question_id')
        .notNull()
        .references(() => assessmentQuestions.id),
    answer: jsonb('answer')
        .$type<string | string[] | boolean>().notNull(),
    answeredAt: timestamp('answered_at', { withTimezone: true }).defaultNow().notNull()
}, (table) => [
    unique().on(table.assessmentId, table.assessmentQuestionId)
]);


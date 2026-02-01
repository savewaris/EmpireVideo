import { pgTable, serial, text, integer, jsonb, timestamp, uuid } from 'drizzle-orm/pg-core';

export const series = pgTable('series', {
    id: uuid('id').defaultRandom().primaryKey(),
    userId: text('user_id').notNull(),
    name: text('name').notNull(),
    topic: text('topic').notNull(),
    voice: text('voice').notNull(),
    style: text('style').notNull(),
    schedule: text('schedule').notNull(),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow(),
});

export const videos = pgTable('videos', {
    id: uuid('id').defaultRandom().primaryKey(),
    seriesId: uuid('series_id').references(() => series.id, { onDelete: 'cascade' }),
    userId: text('user_id').notNull(),
    videoUrl: text('video_url'),
    script: jsonb('script'),
    status: text('status').default('pending'),
    assets: jsonb('assets'),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow(),
});

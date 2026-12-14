CREATE TABLE IF NOT EXISTS events(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    starts_at INTEGER NOT NULL,
    created_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS signups(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    event_id INTEGER NOT NULL REFERENCES events (id),
    email TEXT NOT NULL,
    email_normalized TEXT NOT NULL,
    name TEXT,
    verify_token_hash TEXT UNIQUE,
    verify_token_expires_at INTEGER,
    verified_at INTEGER,
    created_at INTEGER NOT NULL,
    unsubscribed_at INTEGER,
    reminder_sent_at INTEGER,
    UNIQUE (event_id, email_normalized)
);

CREATE TABLE IF NOT EXISTS vouchers(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    signup_id INTEGER NOT NULL UNIQUE REFERENCES signups (id),
    code TEXT NOT NULL UNIQUE,
    view_token_hash TEXT NOT NULL UNIQUE,
    discount_pct INTEGER NOT NULL,
    created_at INTEGER NOT NULL,
    expires_at INTEGER,
    redeemed_at INTEGER
);
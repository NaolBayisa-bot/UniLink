-- depends: 0004_create_safety_tables
-- photo_public_id is a private identifier and must never be returned by any API response.

ALTER TABLE users ADD COLUMN photo_public_id text;

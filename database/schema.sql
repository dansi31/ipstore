
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Приложения
CREATE TABLE IF NOT EXISTS apps (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    bundle_id TEXT,
    category TEXT NOT NULL,
    description TEXT,
    icon_url TEXT,
    is_published BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Версии приложений
CREATE TABLE IF NOT EXISTS app_versions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    app_id UUID NOT NULL REFERENCES apps(id) ON DELETE CASCADE,
    version TEXT NOT NULL,
    build_number TEXT,
    release_notes TEXT,
    ipa_storage_key TEXT,
    file_size BIGINT,
    checksum_sha256 TEXT,
    minimum_ios TEXT,
    is_published BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (app_id, version)
);

-- История загрузок
CREATE TABLE IF NOT EXISTS download_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    version_id UUID NOT NULL REFERENCES app_versions(id),
    downloaded_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Администраторы
CREATE TABLE IF NOT EXISTS admin_users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    username TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Настройки магазина
CREATE TABLE IF NOT EXISTS store_settings (
    key TEXT PRIMARY KEY,
    value JSONB NOT NULL DEFAULT '{}'::jsonb,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Индексы
CREATE INDEX IF NOT EXISTS idx_apps_category
ON apps(category);

CREATE INDEX IF NOT EXISTS idx_apps_published
ON apps(is_published);

CREATE INDEX IF NOT EXISTS idx_versions_app
ON app_versions(app_id);

CREATE INDEX IF NOT EXISTS idx_downloads_version
ON download_events(version_id);

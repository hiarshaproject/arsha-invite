-- ============================================================================
-- DATABASE SCHEMA — Modern Balinese Luxury Wedding Invitation
-- Kompatibel dengan PostgreSQL (Supabase / Railway / Render) & MySQL 8+
-- ============================================================================

-- Tabel utama RSVP & Ucapan Tamu
CREATE TABLE IF NOT EXISTS rsvps (
    id VARCHAR(64) PRIMARY KEY,
    invitation_slug VARCHAR(100) NOT NULL DEFAULT 'raka-ayunda',
    guest_code VARCHAR(40),
    name VARCHAR(160) NOT NULL,
    attendance VARCHAR(20) NOT NULL CHECK (attendance IN ('Hadir', 'Tidak Hadir')),
    guests INTEGER NOT NULL DEFAULT 1,
    message TEXT NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Tabel daftar tamu undangan (opsional untuk manajemen custom domain / check-in QR)
CREATE TABLE IF NOT EXISTS guests (
    id SERIAL PRIMARY KEY,
    invitation_slug VARCHAR(100) NOT NULL DEFAULT 'raka-ayunda',
    guest_code VARCHAR(40) UNIQUE NOT NULL,
    full_name VARCHAR(160) NOT NULL,
    phone VARCHAR(32),
    group_label VARCHAR(80),
    max_seats INTEGER NOT NULL DEFAULT 2,
    checked_in BOOLEAN NOT NULL DEFAULT FALSE,
    checked_in_at TIMESTAMP NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Tabel konfigurasi multi-undangan / custom domain (SaaS Ready)
CREATE TABLE IF NOT EXISTS invitations (
    slug VARCHAR(100) PRIMARY KEY,
    custom_domain VARCHAR(180) UNIQUE,
    couple_title VARCHAR(180) NOT NULL,
    event_date TIMESTAMP NOT NULL,
    config_json TEXT,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_rsvps_slug ON rsvps(invitation_slug);
CREATE INDEX IF NOT EXISTS idx_rsvps_created ON rsvps(created_at DESC);

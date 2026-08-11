-- ============================================================
-- İxtisas Seçimi Portalı — İstifadəçi Autentifikasiyası
-- Neon Tech (PostgreSQL) üçün hazırlanıb
-- ============================================================
-- Bu skripti Neon Console -> SQL Editor bölməsində, database/schema.sql
-- skriptindən AYRI şəkildə işə salın (specialties cədvəlinə toxunmur).
-- ============================================================

CREATE TABLE IF NOT EXISTS users (
    id              SERIAL PRIMARY KEY,
    full_name       VARCHAR(255) NOT NULL,
    email           VARCHAR(255) NOT NULL UNIQUE,
    password_hash   TEXT NOT NULL,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Qeyd: email sütunu artıq UNIQUE olduğu üçün Postgres bu sütun üzərində
-- avtomatik indeks yaradır — girişdə e-poçt axtarışı üçün əlavə indeksə
-- ehtiyac yoxdur.

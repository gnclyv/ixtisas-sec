-- ============================================================
-- İxtisas Seçimi Portalı — Verilənlər Bazası Skripti
-- Neon Tech (PostgreSQL) üçün hazırlanıb
-- ============================================================
-- İstifadə qaydası: Neon Console -> SQL Editor bölməsinə keçin,
-- bu faylın tamamını yapışdırın və "Run" düyməsini basın.
-- ============================================================

-- Mövcud cədvəli sıfırdan yaratmaq istəsəniz (DİQQƏT: bütün məlumatı silir):
-- DROP TABLE IF EXISTS specialties;

CREATE TABLE IF NOT EXISTS specialties (
    id              SERIAL PRIMARY KEY,
    university      VARCHAR(255) NOT NULL,          -- Universitetin adı
    faculty         VARCHAR(255),                    -- Fakültə (istəyə bağlı)
    specialty_name  VARCHAR(255) NOT NULL,           -- İxtisasın adı
    group_name      VARCHAR(10)  NOT NULL,           -- Qəbul qrupu: 'I', 'II', 'III', 'IV'
    min_score       NUMERIC(6, 2) NOT NULL,          -- Keçid balı
    city             VARCHAR(100),                    -- Şəhər (istəyə bağlı)
    description     TEXT,                             -- Qısa təsvir (istəyə bağlı)
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- group_name + min_score üzrə filterləmə API-nin əsas sorğusu olduğu üçün
-- bu iki sütun üzərində birgə indeks sorğu sürətini əhəmiyyətli artırır.
CREATE INDEX IF NOT EXISTS idx_specialties_group_score
    ON specialties (group_name, min_score DESC);


-- ============================================================
-- NÜMUNƏ MƏLUMATLAR (INSERT)
-- Qeyd: aşağıdakı universitet/ixtisas/bal məlumatları yalnız
-- sınaq (demo) məqsədi daşıyır — real keçid balları ilə əvəz edin.
-- ============================================================

INSERT INTO specialties (university, faculty, specialty_name, group_name, min_score, city, description) VALUES
-- I qrup
('Bakı Dövlət Universiteti', 'Mexanika-riyaziyyat fakültəsi', 'Tətbiqi riyaziyyat və kibernetika', 'I', 462.50, 'Bakı', 'Riyazi modelləşdirmə, alqoritmlər və proqramlaşdırma üzrə fundamental hazırlıq.'),
('Azərbaycan Dövlət Neft və Sənaye Universiteti', 'İnformasiya Texnologiyaları və İdarəetmə fakültəsi', 'Proqram mühəndisliyi', 'I', 475.00, 'Bakı', 'Proqram təminatının layihələndirilməsi, işlənməsi və sınaqdan keçirilməsi.'),
('ADA Universiteti', 'İKT Məktəbi', 'İnformasiya texnologiyaları', 'I', 468.00, 'Bakı', 'Beynəlxalq akkreditasiyalı, ingilis dilində tədris olunan proqram.'),
('Xəzər Universiteti', 'Mühəndislik və Tətbiqi Elmlər fakültəsi', 'Kompüter elmləri', 'I', 452.00, 'Bakı', 'Süni intellekt, verilənlər bazası və proqramlaşdırma sahəsində təhsil.'),
('Azərbaycan Dövlət Neft və Sənaye Universiteti', 'Kompüter-informasiya fakültəsi', 'Kompüter mühəndisliyi', 'I', 441.00, 'Bakı', 'Kompüter sistemləri və şəbəkələrinin layihələndirilməsi.'),
('Azərbaycan Texniki Universiteti', 'Radiotexnika və Rabitə fakültəsi', 'Telekommunikasiya mühəndisliyi', 'I', 397.50, 'Bakı', 'Rabitə sistemləri və şəbəkə infrastrukturu sahəsində mütəxəssis hazırlığı.'),
('Bakı Dövlət Universiteti', 'Fizika fakültəsi', 'Fizika müəllimliyi', 'I', 358.00, 'Bakı', 'Orta məktəblərdə fizika fənni üzrə pedaqoji fəaliyyət üçün hazırlıq.'),

-- II qrup
('ADA Universiteti', 'Biznes Məktəbi', 'Biznesin idarə edilməsi', 'II', 455.00, 'Bakı', 'İngilis dilində tədris, beynəlxalq biznes mühiti üçün liderlik hazırlığı.'),
('Azərbaycan Dövlət İqtisad Universiteti (UNEC)', 'Beynəlxalq İqtisadiyyat məktəbi', 'Beynəlxalq iqtisadi münasibətlər', 'II', 431.00, 'Bakı', 'Qlobal iqtisadiyyat, ticarət və maliyyə sahəsində ixtisaslaşma.'),
('Bakı Dövlət Universiteti', 'İqtisadiyyat və İdarəetmə fakültəsi', 'Maliyyə', 'II', 418.50, 'Bakı', 'Bank işi, investisiya və korporativ maliyyə üzrə ixtisaslaşma.'),
('Azərbaycan Dövlət İqtisad Universiteti (UNEC)', 'Uçot-iqtisad fakültəsi', 'Mühasibat uçotu və audit', 'II', 389.00, 'Bakı', 'Maliyyə hesabatlılığı, vergi və audit sahəsində peşəkar hazırlıq.'),

-- III qrup
('Azərbaycan Tibb Universiteti', 'Müalicə-profilaktika fakültəsi', 'Müalicə işi', 'III', 583.00, 'Bakı', 'Ümumi tibb ixtisası, 6 illik təhsil proqramı.'),
('Azərbaycan Tibb Universiteti', 'Stomatologiya fakültəsi', 'Stomatologiya', 'III', 561.00, 'Bakı', 'Diş həkimliyi üzrə nəzəri və praktiki hazırlıq.'),
('Azərbaycan Tibb Universiteti', 'Əczaçılıq fakültəsi', 'Əczaçılıq', 'III', 498.50, 'Bakı', 'Dərman vasitələrinin istehsalı, keyfiyyət nəzarəti və əczaçılıq təcrübəsi.'),
('Bakı Dövlət Universiteti', 'Biologiya fakültəsi', 'Biologiya', 'III', 372.00, 'Bakı', 'Molekulyar biologiya, genetika və ekologiya sahələrində fundamental təhsil.'),

-- IV qrup
('Bakı Dövlət Universiteti', 'Hüquq fakültəsi', 'Hüquqşünaslıq', 'IV', 447.00, 'Bakı', 'Mülki, cinayət və beynəlxalq hüquq sahələrində geniş profilli hazırlıq.'),
('Bakı Dövlət Universiteti', 'Beynəlxalq münasibətlər və iqtisadiyyat fakültəsi', 'Beynəlxalq münasibətlər', 'IV', 429.00, 'Bakı', 'Diplomatiya, xarici siyasət və beynəlxalq təhlükəsizlik sahələri.'),
('Azərbaycan Dillər Universiteti', 'Tərcümə fakültəsi', 'Tərcümə (ingilis dili)', 'IV', 402.00, 'Bakı', 'Yazılı və şifahi tərcümə sahəsində peşəkar hazırlıq.'),
('Bakı Dövlət Universiteti', 'Jurnalistika fakültəsi', 'Jurnalistika', 'IV', 361.50, 'Bakı', 'Media, kütləvi kommunikasiya və rəqəmsal jurnalistika bacarıqları.');


-- ============================================================
-- Yoxlama sorğusu: skript uğurla işlədikdən sonra sətir sayını görmək üçün
-- ============================================================
-- SELECT group_name, COUNT(*) FROM specialties GROUP BY group_name ORDER BY group_name;

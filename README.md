# İxtisas Seçimi Portalı

Topladığınız bal və ixtisas qrupuna uyğun ali təhsil proqramlarını Neon Tech
(PostgreSQL) verilənlər bazasından tapıb göstərən minimalist portal —
istifadəçi qeydiyyatı və girişi ilə birlikdə.

**Stack:** Next.js 16 (App Router) · Tailwind CSS v4 · Framer Motion ·
`@neondatabase/serverless` · `jose` (JWT) · `bcryptjs`

---

## 1. Quraşdırma

```bash
npm install
```

**Tələb olunan versiya:** Node.js 20.9 və ya daha yuxarı (Next.js 16-nın minimum tələbi).

## 2. Verilənlər bazası (Neon)

1. [neon.tech](https://neon.tech) saytında hesab yaradın (və ya mövcud layihənizə daxil olun) və yeni bir proyekt/database yaradın.
2. **Console → SQL Editor** bölməsinə keçin və aşağıdakı İKİ skripti ardıcıl işə salın:
   - `database/schema.sql` — `specialties` cədvəli, indeks və nümunə ixtisas məlumatları
   - `database/auth_schema.sql` — `users` cədvəli (qeydiyyat/giriş üçün)
3. **Console → Connection Details** bölməsindən *pooled* connection string-i kopyalayın.

## 3. Mühit dəyişənləri

```bash
cp .env.local.example .env.local
```

`.env.local` faylını açıb iki dəyəri doldurun:

- `DATABASE_URL` — Neon connection string-iniz
- `JWT_SECRET` — sessiya token-lərini imzalamaq üçün təsadüfi mətn. Yaratmaq üçün:
  ```bash
  node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
  ```

## 4. İşə salın

```bash
npm run dev
```

Brauzerdə [http://localhost:3000](http://localhost:3000) ünvanını açın.

Production build üçün:

```bash
npm run build
npm start
```

---

## Layihə strukturu

```
proxy.js                          → Bütün sayta giriş qapısı (aşağıda izah olunur)
app/
  api/recommendations/route.js   → POST /api/recommendations (Neon sorğusu)
  api/auth/register/route.js     → POST — yeni hesab yaradır, sessiya başladır
  api/auth/login/route.js        → POST — giriş, sessiya başladır
  api/auth/logout/route.js       → POST — sessiyanı bitirir
  api/auth/me/route.js           → GET  — cari istifadəçini qaytarır (varsa)
  login/page.js                  → Giriş forması
  register/page.js               → Qeydiyyat forması
  layout.js                      → Fontlar, metadata, server-side sessiya + Header
  page.js                        → Hero, axtarış formu və nəticə kartları
  globals.css                    → Tailwind v4 CSS-first tema (@theme)
components/
  Header.js                      → Sayt başlığı — giriş vəziyyətini göstərir
lib/
  auth.js                        → Şifrə hash-ləmə (bcrypt) + JWT sessiya yaratma/silmə
  session.js                     → JWT doğrulama (həm auth.js, həm proxy.js istifadə edir)
  constants.js                   → Qrup siyahısı, şans zonası (+15), max bal
database/
  schema.sql                     → CREATE TABLE specialties + nümunə INSERT-lər
  auth_schema.sql                → CREATE TABLE users
```

## Sayt tam qorunur — giriş məcburidir

`proxy.js` layihənin kök qovluğunda yerləşir və **hər** sorğunu səhifə və ya
API-yə çatmazdan əvvəl yoxlayır (Next.js-in "network boundary" mərhələsi —
əvvəlki adı ilə "Middleware"):

- Etibarlı sessiya (giriş) yoxdursa və sorğu `/login` və ya `/register`-dən
  başqa bir yerə gedirsə → avtomatik `/login?next=<istənilən-səhifə>`-ə
  yönləndirilir. Uğurlu girişdən sonra istifadəçi məhz o səhifəyə qaytarılır.
- Eyni qayda `/api/recommendations` üçün də işləyir — girişsiz birbaşa API
  çağırışı da `401` cavabı alır (səhifəyə yox, JSON-a yönləndirilir).
- Artıq giriş etmiş istifadəçi `/login` və ya `/register`-ə getməyə
  çalışsa, avtomatik ana səhifəyə göndərilir.
- Yalnız Next.js-in daxili statik faylları (`_next/*`, şəkillər, favicon)
  və `/api/auth/*` (giriş/qeydiyyat mexanizminin özü) bu qapıdan kənarda
  qalır — əks halda giriş forması özü belə açıla bilməzdi.

Bunu söndürmək (yəni axtarışı yenidən girişsiz açmaq) istəsəniz,
`proxy.js`-dəki `PUBLIC_PATHS` massivinə `"/"` əlavə etmək kifayətdir.

## Autentifikasiya necə işləyir

- Şifrələr `bcryptjs` ilə hash-lənib `users.password_hash` sütununda saxlanılır — açıq mətn şifrə heç vaxt bazaya yazılmır.
- Uğurlu giriş/qeydiyyatdan sonra `jose` ilə imzalanmış JWT yaradılır və **http-only, secure** cookie kimi brauzerə göndərilir (JavaScript-dən oxuna bilməz — XSS-ə qarşı qorunma).
- `app/layout.js` hər səhifə yüklənəndə bu cookie-ni **server tərəfdə** oxuyub doğrulayır və nəticəni `Header`-ə ötürür — buna görə giriş vəziyyəti səhifə açılan kimi düzgün görünür, ayrıca "yüklənir" anı olmur.
- Giriş/şifrə səhv olduqda eyni mesaj göstərilir ("E-poçt və ya şifrə yanlışdır") ki, hansı e-poçtların bazada mövcud olduğu üçüncü şəxslərə sınaqla bəlli olmasın.

**Qeyd — bu, istehsal (production) üçün minimal bir başlanğıcdır.** Real layihədə əlavə etmək istəyəcəyiniz şeylər: e-poçt təsdiqi, şifrə bərpası, cəhd məhdudlaşdırması (rate limiting).

## Axtarış filterləmə məntiqi

`POST /api/recommendations` sorğusu `{ score, group }` qəbul edir və aşağıdakı
şərtə uyğun ixtisasları, keçid balına görə azalan sırada (`ORDER BY min_score DESC`)
qaytarır:

```sql
WHERE group_name = <seçilmiş qrup>
  AND min_score  <= <daxil edilən bal> + 15   -- "şans zonası"
```

## Fərdiləşdirmə

- **Qrup adları:** `lib/constants.js` → `GROUPS`. `value` sahəsi verilənlər bazasındakı `group_name` sütunu ilə eyni olmalıdır.
- **Şans zonası (+15):** `lib/constants.js` → `CHANCE_ZONE`.
- **Sessiya müddəti (7 gün):** `lib/auth.js` → `SESSION_TTL` və `SESSION_MAX_AGE`.
- **Rənglər:** `app/globals.css` → `@theme` bloku (`--color-canvas`, `--color-ink`, `--color-accent`).

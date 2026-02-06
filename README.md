# Subscription Tracker API

Abonelik yönetimi için production-ready REST API. JWT kimlik doğrulama, MongoDB veritabanı, e-posta hatırlatmaları ve güvenlik özellikleri ile geliştirilmiştir.

## 📋 İçindekiler

- [Teknolojiler](#-teknolojiler)
- [Özellikler](#-özellikler)
- [Proje Yapısı](#-proje-yapısı)
- [Kurulum](#-kurulum)
- [API Dokümantasyonu](#-api-dokümantasyonu)
- [Ortam Değişkenleri](#-ortam-değişkenleri)

## 🛠 Teknolojiler

- **Node.js** — Runtime
- **Express.js** — Web framework
- **MongoDB** & **Mongoose** — Veritabanı
- **JWT** — Kimlik doğrulama
- **bcryptjs** — Şifre hashleme
- **Arcjet** — Rate limiting & bot koruması
- **Upstash Workflow** — Zamanlanmış e-posta hatırlatmaları
- **Nodemailer** — E-posta gönderimi
- **Swagger** — API dokümantasyonu

## 🔋 Özellikler

- JWT tabanlı kimlik doğrulama (kayıt, giriş, çıkış)
- Kullanıcı CRUD işlemleri
- Abonelik CRUD işlemleri
- Arcjet ile rate limiting ve bot koruması
- Global hata yönetimi
- Mongoose ile veri modelleme ve ilişkiler
- Upstash ile otomatik e-posta hatırlatmaları (7, 5, 2, 1 gün önce)
- Swagger UI ile interaktif API dokümantasyonu

## 📁 Proje Yapısı

```
subscription-tracker/
├── app.js                 # Ana uygulama giriş noktası
├── config/                # Konfigürasyon dosyaları
│   ├── env.js            # Ortam değişkenleri
│   ├── arcjet.js         # Güvenlik ayarları
│   ├── nodemailer.js     # E-posta ayarları
│   ├── swagger.js        # API dokümantasyonu
│   └── upstash.js        # Workflow client
├── controllers/           # İş mantığı katmanı
├── database/              # Veritabanı bağlantısı
├── middlewares/           # Express middleware'ları
├── models/                # Mongoose modelleri
├── routes/                # API route tanımları
└── utils/                 # Yardımcı fonksiyonlar
```

## 🚀 Kurulum

### Gereksinimler

- [Node.js](https://nodejs.org/) (v18+)
- [MongoDB](https://www.mongodb.com/) (yerel veya Atlas)
- [Git](https://git-scm.com/)

### Adımlar

1. **Projeyi klonlayın**

```bash
git clone <repo-url>
cd subscription-tracker
```

2. **Bağımlılıkları yükleyin**

```bash
npm install
```

3. **Ortam değişkenlerini ayarlayın**

`.env.development.local` dosyası oluşturun (geliştirme için):

```env
PORT=5500
SERVER_URL="http://localhost:5500"
NODE_ENV=development

DB_URI=mongodb://localhost:27017/subscription-tracker

JWT_SECRET=your-super-secret-key-change-in-production
JWT_EXPIRES_IN="7d"

ARCJET_KEY=your-arcjet-key
ARCJET_ENV="development"

# Yerel QStash için önce: npx @upstash/qstash-cli dev (ayrı terminalde)
# Sunucu çıktısındaki QSTASH_TOKEN ve QSTASH_URL kullanın
QSTASH_URL=http://127.0.0.1:8080
QSTASH_TOKEN=your-qstash-token

EMAIL_PASSWORD=your-app-password
```

4. **Uygulamayı çalıştırın**

```bash
# Geliştirme (hot reload)
npm run dev

# Production
npm start
```

API varsayılan olarak [http://localhost:5500](http://localhost:5500) adresinde çalışır.

## 📚 API Dokümantasyonu

Swagger UI ile interaktif dokümantasyona `/api-docs` endpoint'inden erişebilirsiniz:

```
http://localhost:5500/api-docs
```

### Ana Endpoint'ler

| Metod | Endpoint | Açıklama |
|-------|----------|----------|
| POST | `/api/v1/auth/sign-up` | Kayıt ol |
| POST | `/api/v1/auth/sign-in` | Giriş yap |
| POST | `/api/v1/auth/sign-out` | Çıkış yap |
| GET | `/api/v1/users` | Tüm kullanıcılar |
| GET | `/api/v1/users/:id` | Kullanıcı detayı (JWT gerekli) |
| GET | `/api/v1/subscriptions` | Tüm abonelikler |
| POST | `/api/v1/subscriptions` | Abonelik oluştur (JWT gerekli) |
| GET | `/api/v1/subscriptions/user/:id` | Kullanıcının abonelikleri (JWT gerekli) |

### Örnek İstekler

**Kayıt ol:**
```bash
curl -X POST http://localhost:5500/api/v1/auth/sign-up \
  -H "Content-Type: application/json" \
  -d '{"name":"Ahmet","email":"ahmet@test.com","password":"123456"}'
```

**Giriş yap:**
```bash
curl -X POST http://localhost:5500/api/v1/auth/sign-in \
  -H "Content-Type: application/json" \
  -d '{"email":"ahmet@test.com","password":"123456"}'
```

**Abonelik oluştur (JWT ile):**
```bash
curl -X POST http://localhost:5500/api/v1/subscriptions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2OTdiNzY0YTg3MDA0N2JhYWMyMmVjZjEiLCJpYXQiOjE3NzA0MTQxNTEsImV4cCI6MTc3MDUwMDU1MX0.fOi3i4esjg0cdy-2DWJv9p8FFyRwhISCYwSm-GIjCUk" \
  -d '{
    "name": "Netflix Premium",
    "price": 15.99,
    "currency": "USD",
    "frequency": "weekly",
    "category": "entertainment",
    "startDate": "2025-01-01",
    "paymentMethod": "Credit Card"
  }'
```

## ⚙️ Ortam Değişkenleri

| Değişken | Açıklama | Zorunlu |
|----------|----------|---------|
| `PORT` | Sunucu portu | Hayır (varsayılan: 5500) |
| `SERVER_URL` | API base URL | Evet |
| `NODE_ENV` | development / production | Hayır |
| `DB_URI` | MongoDB bağlantı URI | Evet |
| `JWT_SECRET` | JWT imzalama anahtarı | Evet |
| `JWT_EXPIRES_IN` | Token geçerlilik süresi | Hayır |
| `ARCJET_KEY` | Arcjet API anahtarı | Evet |
| `QSTASH_TOKEN` | Upstash QStash token | Evet |
| `QSTASH_URL` | QStash endpoint URL | Evet |
| `EMAIL_PASSWORD` | Gmail uygulama şifresi | Evet |

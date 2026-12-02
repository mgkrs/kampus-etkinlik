# Kampüs Etkinlikleri - Backend API

Bu proje Express.js, MongoDB, Mongoose ve JWT kullanılarak geliştirilmiş REST API sunucusudur.

## Kurulum ve Çalıştırma

```bash
cd backend
npm install
npm run seed
npm run dev
```

## Ortam Değişkenleri (`.env`)

- `PORT`: Sunucu portu (varsayılan `3000`)
- `MONGODB_URI`: MongoDB bağlantı adresi
- `JWT_SECRET`: JWT imzalama anahtarı (zorunlu)
- `JWT_EXPIRES_IN`: Token geçerlilik süresi (ör. `1h`)

## REST Sözleşmesi

| Method | Endpoint | Yetki | Başarılı | Hata |
| :--- | :--- | :--- | :--- | :--- |
| GET | `/health` | Herkes | 200 | - |
| POST | `/auth/register` | Herkes | 201 | 400, 409 |
| POST | `/auth/login` | Herkes | 200 | 401 |
| GET | `/auth/me` | Bearer Token | 200 | 401 |
| GET | `/events` `?search=` & `?category=` | Herkes | 200 | - |
| GET | `/events/upcoming` | Herkes | 200 | - |
| GET | `/events/:id` | Herkes | 200 | 404 |
| POST | `/events` | Bearer Token | 201 | 400, 401 |
| PATCH | `/events/:id` | Token + Sahip | 200 | 400, 401, 403, 404 |
| DELETE | `/events/:id` | Token + Sahip | 204 | 401, 403, 404 |

**Hata Formatı:**
```json
{
  "error": {
    "message": "Hata mesajı burada yer alır"
  }
}
```
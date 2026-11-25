# Kampüs Etkinlikleri - Backend API

Bu proje Express.js, MongoDB ve Mongoose kullanılarak geliştirilmiş REST API sunucusudur.

## Kurulum ve Çalıştırma

```bash
cd backend
npm install
npm run seed
npm run dev
```

## REST Sözleşmesi

| Method | Endpoint | Amaç | Başarılı | Hata | Durum |
| :--- | :--- | :--- | :--- | :--- | :--- |
| GET | `/health` | Sunucu durumu | 200 | - | Çalışıyor |
| GET | `/events` `?search=` & `?category=` | Listeyi getir / filtrele | 200 | - | Çalışıyor |
| GET | `/events/upcoming` | Yaklaşan etkinlikler | 200 | - | Çalışıyor |
| GET | `/events/:id` | Tek etkinlik | 200 | 404 | Çalışıyor |
| POST | `/events` | Yeni etkinlik | 201 | 400 | Çalışıyor |
| PATCH | `/events/:id` | Güncelle | 200 | 400, 404 | Çalışıyor |
| DELETE | `/events/:id` | Sil | 204 | 404 | Çalışıyor |

**Hata Formatı:**
```json
{
  "error": {
    "message": "Hata mesajı burada yer alır"
  }
}
```
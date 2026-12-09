# TaskFlow - Proje Tanıtım Dokümanı

**Proje:** Görev ve Proje Yönetim Sistemi API Geliştirme Projesi
**Eğitim:** Node.js ile Backend Programlama - Bitirme Projesi
**Hazırlayan:** Tugce Kurtulmus
**Tarih:** Aralık 2026

## 1. Projenin Amacı

Bu proje, Node.js eğitimi boyunca edinilen bilgilerin uygulamalı olarak gösterilmesi amacıyla geliştirilmiştir. Gerçek hayatta kullanılabilecek, REST API mantığında çalışan bir Görev ve Proje Yönetim Sistemi API'si tasarlanmış ve geliştirilmiştir.

## 2. Senaryo

Bir yazılım şirketi, ekip içindeki görevleri ve çalışanların sorumluluklarını tek bir yerden takip etmek istemektedir. TaskFlow API; görevlerin oluşturulmasını, çalışanlara atanmasını, durumlarının takip edilmesini ve önceliklendirilmesini sağlar.

## 3. Sistem Özeti

- **Teknolojiler:** Node.js, Express.js
- **Mimari:** Route - Controller - Veri katmanı şeklinde ayrılmış yapı
- **Veri saklama:** JSON dosyası (`data/tasks.json`)
- **Middleware:** Logger (method, endpoint ve zaman damgası kaydı) ve Validation (veri doğrulama)
- **Test aracı:** Postman

## 4. Veri Modeli

Bir görev şu alanlara sahiptir:

| Alan | Açıklama |
|------|----------|
| id | Görevin benzersiz numarası |
| title | Görev başlığı (zorunlu) |
| description | Görev açıklaması |
| status | Durum: pending, in-progress, completed |
| priority | Öncelik: low, medium, high |
| assignee | Görevin atandığı çalışan |
| createdAt | Oluşturulma zamanı |
| updatedAt | Son güncellenme zamanı |

## 5. API Endpoint'leri

| Method | Endpoint | Açıklama |
|--------|----------|----------|
| POST | /tasks | Yeni görev oluşturur |
| GET | /tasks | Tüm görevleri listeler |
| GET | /tasks/:id | Belirli bir görevi getirir |
| PUT | /tasks/:id | Görevi günceller |
| DELETE | /tasks/:id | Görevi siler |

## 6. Logger Middleware

Sisteme gelen her istek için method, endpoint ve zaman damgası hem konsola hem de `logs/requests.log` dosyasına yazılır. Örnek kayıt:

```
[2026-12-08T10:15:30.123Z] GET /tasks
```

## 6.1 Validation Middleware (İsteğe bağlı olan kısım eklendi.)

Logger'a ek olarak ikinci bir middleware geliştirilmiştir. `validateTask.js`, görev ekleme
ve güncelleme isteklerinde `title`, `description`, `status`, `priority` ve `assignee`
alanlarını doğrular. Geçersiz veya eksik veri gönderildiğinde API, işlemi yapmadan önce
`400 Bad Request` durum kodu ve hangi alanın neden hatalı olduğunu açıklayan bir mesaj döndürür.

## 6.2 Gelişmiş API Özellikleri (İsteğe bağlı olan kısım eklendi.)

Temel CRUD işlemlerine ek olarak aşağıdaki özellikler geliştirilmiştir:

- Duruma göre filtreleme (`/tasks?status=completed`)
- Önceliğe göre filtreleme (`/tasks?priority=high`)
- Görev arama (`/tasks/search?keyword=backend`)
- Kullanıcı bazlı listeleme (`/tasks/assignee/musa`)
- Sayfalama (`/tasks?page=1&limit=10`)
- Sıralama (`/tasks?sort=createdAt`)

## 7. Test

Tüm CRUD endpoint'leri Postman üzerinden test edilmiş ve doğru çalıştığı doğrulanmıştır. Ekran görüntüleri `docs/screenshots/` klasöründedir.

## 8. Sonuç

Proje; çalışan bir REST API, eksiksiz CRUD operasyonları, routing yapısı ve temel middleware kullanımını içermektedir. İsteğe bağlı olarak filtreleme, arama, sayfalama, sıralama ve doğrulama (validation) özellikleri de eklenmiştir. İleride raporlama servisleriyle genişletilebilir.

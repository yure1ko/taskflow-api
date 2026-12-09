# TaskFlow - Proje Tanıtım Dokümanı

**Proje:** Görev ve Proje Yönetim Sistemi API Geliştirme Projesi
**Eğitim:** Node.js ile Backend Programlama - Bitirme Projesi
**Hazırlayan:** [Ad Soyad]
**Tarih:** Aralık 2026

## 1. Projenin Amacı

Bu proje, Node.js eğitimi boyunca edinilen bilgilerin uygulamalı olarak gösterilmesi amacıyla geliştirilmiştir. Gerçek hayatta kullanılabilecek, REST API mantığında çalışan bir Görev ve Proje Yönetim Sistemi API'si tasarlanmış ve geliştirilmiştir.

## 2. Senaryo

Bir yazılım şirketi, ekip içindeki görevleri ve çalışanların sorumluluklarını tek bir yerden takip etmek istemektedir. TaskFlow API; görevlerin oluşturulmasını, çalışanlara atanmasını, durumlarının takip edilmesini ve önceliklendirilmesini sağlar.

## 3. Sistem Özeti

- **Teknolojiler:** Node.js, Express.js
- **Mimari:** Route - Controller - Veri katmanı şeklinde ayrılmış yapı
- **Veri saklama:** JSON dosyası (`data/tasks.json`)
- **Middleware:** Logger (method, endpoint ve zaman damgası kaydı)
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

## 7. Test

Tüm CRUD endpoint'leri Postman üzerinden test edilmiş ve doğru çalıştığı doğrulanmıştır. Ekran görüntüleri `docs/screenshots/` klasöründedir.

## 8. Sonuç

Proje; çalışan bir REST API, eksiksiz CRUD operasyonları, routing yapısı ve temel middleware kullanımını içermektedir. İleride filtreleme, doğrulama (validation) ve raporlama gibi özelliklerle genişletilebilir.

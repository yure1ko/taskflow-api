# TaskFlow - Görev ve Proje Yönetim Sistemi API

Node.js ve Express.js ile geliştirilmiş, REST API mantığında çalışan bir görev yönetim sistemidir.
Node.js ile Backend Programlama Bitirme Projesi kapsamında hazırlanmıştır.

## Özellikler

- Görev ekleme, listeleme, detay görüntüleme, güncelleme ve silme (CRUD)
- Görev durumu, önceliği ve atanan kişi takibi
- Logger middleware: her isteğin method, endpoint ve zaman damgası konsola ve `logs/requests.log` dosyasına yazılır
- Veriler `data/tasks.json` dosyasında saklanır (veri tabanı gerekmez)

## Gereksinimler

- [Node.js](https://nodejs.org) (LTS sürüm, 18 ve üzeri)
- [Postman](https://www.postman.com/downloads/) (test için)

## Kurulum

1. Projeyi bilgisayarına indirin:
   ```bash
   git clone https://github.com/yure1ko/taskflow-api.git
   cd taskflow-api
   ```
2. Bağımlılıkları kurun:
   ```bash
   npm install
   ```
3. Sunucuyu başlatın:
   ```bash
   npm start
   ```
4. Tarayıcıda `http://localhost:3000` adresini açın. "TaskFlow API çalışıyor" mesajını görmelisiniz.

## Proje Yapısı

```
taskflow-api/
├── app.js                      # Express uygulaması, middleware ve route bağlantıları
├── server.js                   # Sunucuyu başlatan dosya
├── package.json
├── controllers/
│   └── taskController.js       # CRUD iş mantığı
├── routes/
│   └── taskRoutes.js           # Endpoint tanımları
├── middleware/
│   └── logger.js               # İstek kayıt (logger) middleware'i
├── data/
│   ├── taskStore.js            # JSON dosyasını okuma/yazma
│   └── tasks.json              # Görev verileri
└── docs/
    ├── proje-tanitim.md        # Proje tanıtım dokümanı
    └── screenshots/            # Postman test ekran görüntüleri
```

## API Endpoint'leri

| Method | Endpoint     | Açıklama        |
|--------|--------------|-----------------|
| POST   | /tasks       | Görev ekle      |
| GET    | /tasks       | Tüm görevleri listele |
| GET    | /tasks/:id   | Görev detayı    |
| PUT    | /tasks/:id   | Görev güncelle  |
| DELETE | /tasks/:id   | Görev sil       |

### Görev Alanları

| Alan        | Tip    | Açıklama                                    |
|-------------|--------|---------------------------------------------|
| id          | number | Otomatik oluşturulur                        |
| title       | string | Zorunlu                                     |
| description | string | Opsiyonel                                   |
| status      | string | `pending`, `in-progress`, `completed` (varsayılan: `pending`) |
| priority    | string | `low`, `medium`, `high` (varsayılan: `medium`) |
| assignee    | string | Görevin atandığı kişi                       |
| createdAt   | string | Otomatik oluşturulur                        |
| updatedAt   | string | Otomatik güncellenir                        |

### Örnek İstekler

**Görev ekle** - `POST /tasks`
```json
{
  "title": "API dokümanını yaz",
  "description": "Endpoint açıklamalarını hazırla",
  "priority": "high",
  "assignee": "musa"
}
```
Yanıt: `201 Created`

**Görev güncelle** - `PUT /tasks/1`
```json
{
  "status": "completed"
}
```
Yanıt: `200 OK`

**Görev sil** - `DELETE /tasks/1`

Yanıt: `200 OK` - `{ "message": "Görev silindi", ... }`

### Hata Durumları

| Durum | Anlamı |
|-------|--------|
| 400   | Eksik (`title`) veya geçersiz JSON |
| 404   | Görev veya endpoint bulunamadı |

## Postman ile Test

Test ekran görüntüleri `docs/screenshots/` klasöründe yer almaktadır.

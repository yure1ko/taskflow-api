# TaskFlow - Görev ve Proje Yönetim Sistemi API

Node.js ve Express.js ile geliştirilmiş, REST API mantığında çalışan bir görev yönetim sistemidir.
Node.js ile Backend Programlama Bitirme Projesi kapsamında hazırlanmıştır.

## Özellikler

- Görev ekleme, listeleme, detay görüntüleme, güncelleme ve silme (CRUD)
- Görev durumu, önceliği ve atanan kişi takibi
- Logger middleware: her isteğin method, endpoint ve zaman damgası konsola ve `logs/requests.log` dosyasına yazılır
- Validation middleware: geçersiz veya eksik veride açıklayıcı hata mesajıyla `400 Bad Request` döner
- Filtreleme (durum, öncelik), arama, kullanıcı bazlı listeleme, sayfalama ve sıralama
- Veriler `data/tasks.json` dosyasında saklanır (veri tabanı gerekmez)

## Gereksinimler

- [Node.js](https://nodejs.org) (LTS sürüm, 18 veya üzeri)
- [Postman](https://www.postman.com/downloads/) (test için)

## Kurulum

1. Projeyi bilgisayarınıza indirin:
   ```bash
   git clone https://github.com/KULLANICI_ADIN/taskflow-api.git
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
│   ├── logger.js               # İstek kayıt (logger) middleware'i
│   └── validateTask.js         # Validation (doğrulama) middleware'i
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

### Gelişmiş API Özellikleri (İsteğe Bağlı)

| Method | Endpoint | Açıklama |
|--------|----------|----------|
| GET | `/tasks?status=completed` | Duruma göre filtreleme |
| GET | `/tasks?priority=high` | Önceliğe göre filtreleme |
| GET | `/tasks/search?keyword=backend` | Başlık ve açıklamada arama |
| GET | `/tasks/assignee/musa` | Kullanıcıya atanan görevler |
| GET | `/tasks?page=1&limit=10` | Sayfalama |
| GET | `/tasks?sort=createdAt` | Sıralama (`&order=desc` ile ters sıra) |

- Parametreler birleştirilebilir: `/tasks?status=pending&priority=high&sort=title&page=1&limit=5`
- Sıralanabilir alanlar: `id`, `title`, `status`, `priority`, `assignee`, `createdAt`, `updatedAt`
- `limit` en fazla 100 olabilir. `page` veya `limit` gönderilirse yanıt şu formatta gelir:
  ```json
  {
    "page": 1,
    "limit": 10,
    "total": 25,
    "totalPages": 3,
    "data": [ ... ]
  }
  ```
  Sayfalama kullanılmazsa yanıt, düz bir görev dizisidir.
- Arama büyük/küçük harf duyarsızdır (`backend` ve `BACKEND` aynı sonucu verir).

### Validation Middleware (İsteğe Bağlı)

`middleware/validateTask.js` dosyası, görev eklerken ve güncellerken gelen veriyi doğrular.
Geçersiz veri gönderilirse `400 Bad Request` ve açıklayıcı bir hata mesajı döner.

| Alan | Kural |
|------|-------|
| title | POST'ta zorunlu, metin, 3-100 karakter |
| description | Opsiyonel, metin, en fazla 500 karakter |
| status | `pending`, `in-progress` veya `completed` |
| priority | `low`, `medium` veya `high` |
| assignee | Opsiyonel, metin, 2-50 karakter (`null` = atamayı kaldır) |

Ayrıca `:id` parametresi pozitif tam sayı olmalıdır; `page`, `limit`, `sort`, `order`,
`status` ve `priority` sorgu parametreleri de doğrulanır. PUT isteğinde en az bir alan gönderilmelidir.

Örnek hatalı istek: `POST /tasks` ile `{ "title": "ab", "priority": "urgent" }`

Yanıt (`400 Bad Request`):
```json
{
  "message": "Doğrulama hatası",
  "errors": [
    { "field": "title", "message": "title 3 ile 100 karakter arasında olmalıdır" },
    { "field": "priority", "message": "priority şunlardan biri olmalıdır: low, medium, high" }
  ]
}
```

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
| 400   | Doğrulama hatası (eksik/geçersiz alan, geçersiz id veya sorgu parametresi) veya geçersiz JSON |
| 404   | Görev veya endpoint bulunamadı |

## Postman ile Test

Test ekran görüntüleri `docs/screenshots/` klasöründe yer almaktadır.

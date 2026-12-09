const express = require("express");
const logger = require("./middleware/logger");
const taskRoutes = require("./routes/taskRoutes");

const app = express();

// JSON gövdesini (request body) okuyabilmek için
app.use(express.json());

// Temel middleware: her isteği kayıt altına alır
app.use(logger);

// Ana sayfa: API'nin ayakta olduğunu gösterir
app.get("/", (req, res) => {
  res.json({
    message: "TaskFlow API çalışıyor",
    endpoints: [
      "POST   /tasks",
      "GET    /tasks",
      "GET    /tasks/:id",
      "PUT    /tasks/:id",
      "DELETE /tasks/:id",
    ],
  });
});

// Görev route'ları
app.use("/tasks", taskRoutes);

// Tanımsız bir adrese istek gelirse
app.use((req, res) => {
  res.status(404).json({ message: "Endpoint bulunamadı" });
});

// Bozuk JSON gibi beklenmeyen hatalar için
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Geçersiz JSON gönderildi" });
  }
  console.error(err);
  res.status(500).json({ message: "Sunucu hatası" });
});

module.exports = app;

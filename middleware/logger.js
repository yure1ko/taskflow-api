const fs = require("fs");
const path = require("path");

const LOG_DIR = path.join(__dirname, "..", "logs");
const LOG_FILE = path.join(LOG_DIR, "requests.log");

// logs klasörü yoksa oluştur
if (!fs.existsSync(LOG_DIR)) {
  fs.mkdirSync(LOG_DIR, { recursive: true });
}

// Her isteğin method, endpoint ve zaman damgasını kaydeder
function logger(req, res, next) {
  const timestamp = new Date().toISOString();
  const line = `[${timestamp}] ${req.method} ${req.originalUrl}`;

  // Konsola yaz
  console.log(line);

  // Log dosyasına da ekle
  fs.appendFile(LOG_FILE, line + "\n", (err) => {
    if (err) console.error("Log dosyasına yazılamadı:", err.message);
  });

  next(); // isteğin sonraki adıma geçmesini sağlar
}

module.exports = logger;

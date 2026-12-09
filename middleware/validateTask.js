// Validation (doğrulama) middleware'leri
// Geçersiz veya eksik veri geldiğinde 400 Bad Request + açıklayıcı hata mesajı döner.

const VALID_STATUS = ["pending", "in-progress", "completed"];
const VALID_PRIORITY = ["low", "medium", "high"];
const SORT_FIELDS = [
  "id",
  "title",
  "status",
  "priority",
  "assignee",
  "createdAt",
  "updatedAt",
];

// Tüm doğrulama hataları aynı formatta döner
function sendValidationError(res, errors) {
  return res.status(400).json({ message: "Doğrulama hatası", errors });
}

// POST ve PUT için gövde (body) doğrulaması
// requireTitle: true  -> POST (title zorunlu)
// requireTitle: false -> PUT  (gönderilen alanlar doğrulanır, en az biri şart)
function validateTaskBody({ requireTitle }) {
  return (req, res, next) => {
    const body = req.body;

    if (body === null || typeof body !== "object" || Array.isArray(body)) {
      return sendValidationError(res, [
        { field: "body", message: "İstek gövdesi bir JSON nesnesi olmalıdır" },
      ]);
    }

    const errors = [];
    const { title, description, status, priority, assignee } = body;

    // title
    if (title === undefined) {
      if (requireTitle) {
        errors.push({ field: "title", message: "title alanı zorunludur" });
      }
    } else if (typeof title !== "string") {
      errors.push({ field: "title", message: "title metin (string) olmalıdır" });
    } else if (title.trim().length < 3 || title.trim().length > 100) {
      errors.push({
        field: "title",
        message: "title 3 ile 100 karakter arasında olmalıdır",
      });
    }

    // description (boş bırakılabilir)
    if (description !== undefined) {
      if (typeof description !== "string") {
        errors.push({
          field: "description",
          message: "description metin (string) olmalıdır",
        });
      } else if (description.length > 500) {
        errors.push({
          field: "description",
          message: "description en fazla 500 karakter olabilir",
        });
      }
    }

    // status
    if (status !== undefined && !VALID_STATUS.includes(status)) {
      errors.push({
        field: "status",
        message: `status şunlardan biri olmalıdır: ${VALID_STATUS.join(", ")}`,
      });
    }

    // priority
    if (priority !== undefined && !VALID_PRIORITY.includes(priority)) {
      errors.push({
        field: "priority",
        message: `priority şunlardan biri olmalıdır: ${VALID_PRIORITY.join(", ")}`,
      });
    }

    // assignee (null = kimseye atanmamış)
    if (assignee !== undefined && assignee !== null) {
      if (typeof assignee !== "string") {
        errors.push({
          field: "assignee",
          message: "assignee metin (string) olmalıdır",
        });
      } else if (assignee.trim().length < 2 || assignee.trim().length > 50) {
        errors.push({
          field: "assignee",
          message: "assignee 2 ile 50 karakter arasında olmalıdır",
        });
      }
    }

    // PUT'ta hiçbir alan gönderilmediyse
    if (!requireTitle) {
      const fields = ["title", "description", "status", "priority", "assignee"];
      if (!fields.some((f) => body[f] !== undefined)) {
        errors.push({
          field: "body",
          message:
            "Güncellenecek en az bir alan gönderilmelidir (title, description, status, priority, assignee)",
        });
      }
    }

    if (errors.length > 0) {
      return sendValidationError(res, errors);
    }

    // Doğrulama geçti: metinlerin başındaki/sonundaki boşlukları temizle
    if (typeof title === "string") body.title = title.trim();
    if (typeof description === "string") body.description = description.trim();
    if (typeof assignee === "string") body.assignee = assignee.trim();

    next();
  };
}

// :id parametresi pozitif bir tam sayı olmalı (router.param ile kullanılır)
function validateIdParam(req, res, next, value) {
  if (!/^[1-9]\d*$/.test(value)) {
    return sendValidationError(res, [
      { field: "id", message: "id pozitif bir tam sayı olmalıdır" },
    ]);
  }
  next();
}

// GET /tasks için query (filtre, sıralama, sayfalama) doğrulaması
function validateListQuery(req, res, next) {
  const { status, priority, sort, order, page, limit } = req.query;
  const errors = [];

  // Tekrarlanan parametreler (?status=a&status=b) dizi olarak gelir, reddet
  for (const [key, value] of Object.entries(req.query)) {
    if (typeof value !== "string") {
      errors.push({ field: key, message: `${key} tek bir değer olmalıdır` });
    }
  }
  if (errors.length > 0) return sendValidationError(res, errors);

  if (status !== undefined && !VALID_STATUS.includes(status)) {
    errors.push({
      field: "status",
      message: `status şunlardan biri olmalıdır: ${VALID_STATUS.join(", ")}`,
    });
  }

  if (priority !== undefined && !VALID_PRIORITY.includes(priority)) {
    errors.push({
      field: "priority",
      message: `priority şunlardan biri olmalıdır: ${VALID_PRIORITY.join(", ")}`,
    });
  }

  if (sort !== undefined && !SORT_FIELDS.includes(sort)) {
    errors.push({
      field: "sort",
      message: `sort şunlardan biri olmalıdır: ${SORT_FIELDS.join(", ")}`,
    });
  }

  if (order !== undefined && !["asc", "desc"].includes(order)) {
    errors.push({ field: "order", message: "order asc veya desc olmalıdır" });
  }

  if (page !== undefined && !/^[1-9]\d*$/.test(page)) {
    errors.push({ field: "page", message: "page pozitif bir tam sayı olmalıdır" });
  }

  if (limit !== undefined && !(/^[1-9]\d*$/.test(limit) && Number(limit) <= 100)) {
    errors.push({
      field: "limit",
      message: "limit 1 ile 100 arasında bir tam sayı olmalıdır",
    });
  }

  if (errors.length > 0) return sendValidationError(res, errors);
  next();
}

// GET /tasks/search için keyword doğrulaması
function validateSearchQuery(req, res, next) {
  const { keyword } = req.query;

  if (typeof keyword !== "string" || keyword.trim() === "") {
    return sendValidationError(res, [
      { field: "keyword", message: "keyword parametresi zorunludur (örn: ?keyword=backend)" },
    ]);
  }
  next();
}

module.exports = {
  validateCreateTask: validateTaskBody({ requireTitle: true }),
  validateUpdateTask: validateTaskBody({ requireTitle: false }),
  validateIdParam,
  validateListQuery,
  validateSearchQuery,
};

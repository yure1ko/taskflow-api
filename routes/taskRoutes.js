const express = require("express");
const controller = require("../controllers/taskController");
const {
  validateCreateTask,
  validateUpdateTask,
  validateIdParam,
  validateListQuery,
  validateSearchQuery,
} = require("../middleware/validateTask");

const router = express.Router();

// :id içeren tüm route'larda id otomatik doğrulanır
router.param("id", validateIdParam);

// DİKKAT: /search ve /assignee/:name, /:id'den ÖNCE tanımlanmalıdır.
// Aksi halde "search" kelimesi bir id sanılır.
router.get("/search", validateSearchQuery, controller.searchTasks); // Görev arama
router.get("/assignee/:name", controller.getTasksByAssignee); // Kullanıcı bazlı listeleme

router.post("/", validateCreateTask, controller.createTask); // Görev ekleme
router.get("/", validateListQuery, controller.getAllTasks); // Listeleme (filtre, sıralama, sayfalama)
router.get("/:id", controller.getTaskById); // Görev detayı
router.put("/:id", validateUpdateTask, controller.updateTask); // Görev güncelleme
router.delete("/:id", controller.deleteTask); // Görev silme

module.exports = router;

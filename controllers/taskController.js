const { readTasks, writeTasks } = require("../data/taskStore");

const PRIORITY_RANK = { low: 1, medium: 2, high: 3 };

// Arama ve karşılaştırma için metni normalleştirir (büyük/küçük harf ve Türkçe ı/İ farkını yok sayar)
function normalize(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/̇/g, "")
    .replace(/ı/g, "i");
}

// Görevleri verilen alana göre sıralar (orijinal diziyi değiştirmez)
function sortTasks(tasks, field, order) {
  const direction = order === "desc" ? -1 : 1;

  return [...tasks].sort((a, b) => {
    let x = a[field];
    let y = b[field];

    // Sayısal alanlar (id, priority sırası) doğrudan karşılaştırılır
    if (field === "id" || field === "priority") {
      x = field === "priority" ? PRIORITY_RANK[x] || 0 : x;
      y = field === "priority" ? PRIORITY_RANK[y] || 0 : y;
      return (x - y) * direction;
    }

    // Metin alanları Türkçe alfabeye göre karşılaştırılır (İ, Ş, Ç doğru yere gelir)
    return String(x || "").localeCompare(String(y || ""), "tr") * direction;
  });
}

// Görev ekleme: POST /tasks
exports.createTask = (req, res) => {
  const { title, description, status, priority, assignee } = req.body;

  const tasks = readTasks();
  const now = new Date().toISOString();

  // Yeni id: mevcut en büyük id + 1
  const newId = tasks.length > 0 ? Math.max(...tasks.map((t) => t.id)) + 1 : 1;

  const newTask = {
    id: newId,
    title,
    description: description || "",
    status: status || "pending",
    priority: priority || "medium",
    assignee: assignee || null,
    createdAt: now,
    updatedAt: now,
  };

  tasks.push(newTask);
  writeTasks(tasks);

  res.status(201).json(newTask);
};

// Görev listeleme: GET /tasks
// Opsiyonel: ?status= &priority= &sort= &order= &page= &limit=
exports.getAllTasks = (req, res) => {
  const { status, priority, sort, order, page, limit } = req.query;

  let tasks = readTasks();

  // Filtreleme
  if (status !== undefined) tasks = tasks.filter((t) => t.status === status);
  if (priority !== undefined) tasks = tasks.filter((t) => t.priority === priority);

  // Sıralama
  if (sort !== undefined) tasks = sortTasks(tasks, sort, order);

  // Sayfalama: page veya limit gönderildiyse sayfa bilgisiyle birlikte döner
  if (page !== undefined || limit !== undefined) {
    const currentPage = Number(page) || 1;
    const perPage = Number(limit) || 10;
    const total = tasks.length;
    const totalPages = Math.max(1, Math.ceil(total / perPage));
    const start = (currentPage - 1) * perPage;

    return res.json({
      page: currentPage,
      limit: perPage,
      total,
      totalPages,
      data: tasks.slice(start, start + perPage),
    });
  }

  // Sayfalama yoksa düz dizi döner (temel CRUD davranışı korunur)
  res.json(tasks);
};

// Görev arama: GET /tasks/search?keyword=backend (başlık ve açıklamada arar)
exports.searchTasks = (req, res) => {
  const keyword = normalize(req.query.keyword.trim());

  const results = readTasks().filter(
    (t) =>
      normalize(t.title).includes(keyword) ||
      normalize(t.description).includes(keyword)
  );

  res.json(results);
};

// Kullanıcı bazlı listeleme: GET /tasks/assignee/:name
exports.getTasksByAssignee = (req, res) => {
  const name = normalize(req.params.name);

  const results = readTasks().filter((t) => normalize(t.assignee) === name);

  res.json(results);
};

// Görev detayı: GET /tasks/:id
exports.getTaskById = (req, res) => {
  const id = Number(req.params.id);
  const task = readTasks().find((t) => t.id === id);

  if (!task) {
    return res.status(404).json({ message: "Görev bulunamadı" });
  }

  res.json(task);
};

// Görev güncelleme: PUT /tasks/:id
exports.updateTask = (req, res) => {
  const id = Number(req.params.id);
  const tasks = readTasks();
  const index = tasks.findIndex((t) => t.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Görev bulunamadı" });
  }

  const { title, description, status, priority, assignee } = req.body;

  // Sadece gönderilen alanlar güncellenir
  const current = tasks[index];
  tasks[index] = {
    ...current,
    title: title !== undefined ? title : current.title,
    description: description !== undefined ? description : current.description,
    status: status !== undefined ? status : current.status,
    priority: priority !== undefined ? priority : current.priority,
    assignee: assignee !== undefined ? assignee : current.assignee,
    updatedAt: new Date().toISOString(),
  };

  writeTasks(tasks);
  res.json(tasks[index]);
};

// Görev silme: DELETE /tasks/:id
exports.deleteTask = (req, res) => {
  const id = Number(req.params.id);
  const tasks = readTasks();
  const index = tasks.findIndex((t) => t.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Görev bulunamadı" });
  }

  const [deleted] = tasks.splice(index, 1);
  writeTasks(tasks);

  res.json({ message: "Görev silindi", task: deleted });
};

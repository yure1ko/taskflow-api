const { readTasks, writeTasks } = require("../data/taskStore");

// Görev ekleme: POST /tasks
exports.createTask = (req, res) => {
  const { title, description, status, priority, assignee } = req.body;

  if (!title) {
    return res.status(400).json({ message: "title alanı zorunludur" });
  }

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
exports.getAllTasks = (req, res) => {
  const tasks = readTasks();
  res.json(tasks);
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

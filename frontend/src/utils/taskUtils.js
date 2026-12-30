export function validateTask(task) {
  const errors = {};
  const title = typeof task?.title === 'string' ? task.title.trim() : '';

  if (!title) errors.title = 'Judul wajib diisi';
  else if (title.length > 150) errors.title = 'Judul maksimal 150 karakter';

  if (task?.dueDate) {
    const date = new Date(`${task.dueDate}T00:00:00Z`);
    const valid = !Number.isNaN(date.getTime()) && date.toISOString().startsWith(task.dueDate);
    if (!valid) errors.dueDate = 'Deadline tidak valid';
  }

  return errors; // objek kosong berarti valid
}

export function filterTasks(tasks, { search = '', status = '', priority = '' } = {}) {
  if (!Array.isArray(tasks)) return [];
  const keyword = search.trim().toLowerCase();

  return tasks.filter(
    (task) =>
      typeof task?.title === 'string' &&
      task.title.toLowerCase().includes(keyword) &&
      (!status || task.status === status) &&
      (!priority || task.priority === priority),
  );
}

export function countCompletedTasks(tasks) {
  if (!Array.isArray(tasks)) return 0;
  return tasks.filter((task) => task?.status === 'done').length;
}
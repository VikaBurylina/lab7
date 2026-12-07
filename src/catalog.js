// Варіант 3: «Студентські проєкти», додаткова функція — фільтр за статусом.
export const STATUSES = ['planned', 'in_progress', 'done'];

export const resources = [
  { title: 'Портал студентських проєктів', technology: 'Node.js', status: 'in_progress' },
  { title: 'Телеграм-бот розкладу', technology: 'Python', status: 'done' },
  { title: 'Каталог навчальних ресурсів', technology: 'JavaScript', status: 'done' },
  { title: 'Сайт кафедри', technology: 'HTML/CSS', status: 'planned' },
  { title: 'Мобільний застосунок обліку оцінок', technology: 'Kotlin', status: 'in_progress' },
  { title: 'Система бронювання аудиторій', technology: 'Express', status: 'planned' },
  { title: 'Docker-стенд для лабораторних', technology: 'Docker', status: 'done' },
  { title: 'REST API менеджера завдань', technology: 'SQLite', status: 'in_progress' }
];

// Пошук за назвою (без урахування регістру та зайвих пробілів).
export function filterResources(items, query = '') {
  const q = query.trim().toLowerCase();
  return items.filter(item =>
    item.title.toLowerCase().includes(q));
}

// Додаткова функція варіанта 3: фільтр за статусом.
// Порожнє значення або 'all' повертає всі записи.
export function filterByStatus(items, status = 'all') {
  if (!status || status === 'all') {
    return items;
  }
  return items.filter(item => item.status === status);
}

// Комбінація пошуку та фільтра.
export function applyFilters(items, { query = '', status = 'all' } = {}) {
  return filterByStatus(filterResources(items, query), status);
}

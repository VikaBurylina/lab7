import { resources, applyFilters } from './catalog.js';

const labels = {
  planned: 'Заплановано',
  in_progress: 'У роботі',
  done: 'Завершено'
};

const input = document.querySelector('#search');
const select = document.querySelector('#status-filter');
const list = document.querySelector('#items');
const status = document.querySelector('#status');

function render() {
  const found = applyFilters(resources, {
    query: input.value,
    status: select.value
  });
  list.replaceChildren();
  for (const item of found) {
    const li = document.createElement('li');
    li.textContent = `${item.title} — ${item.technology} — ${labels[item.status]}`;
    list.append(li);
  }
  status.textContent = `Знайдено: ${found.length}`;
}

input.addEventListener('input', render);
select.addEventListener('change', render);
render();

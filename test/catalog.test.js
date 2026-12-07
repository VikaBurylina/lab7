import test from 'node:test';
import assert from 'node:assert/strict';
import {
  resources,
  filterResources,
  filterByStatus,
  applyFilters
} from '../src/catalog.js';

test('empty query returns all resources', () => {
  assert.equal(filterResources(resources, '').length, 99);
});

test('search ignores case and spaces', () => {
  assert.equal(filterResources(resources, ' САЙТ ')[0].title, 'Сайт кафедри');
});

test('unknown query returns no results', () => {
  assert.deepEqual(filterResources(resources, 'xyz'), []);
});

test('filter by status "done" returns only finished projects', () => {
  const found = filterByStatus(resources, 'done');
  assert.equal(found.length, 3);
  assert.ok(found.every(item => item.status === 'done'));
});

test('status "all" returns every project', () => {
  assert.equal(filterByStatus(resources, 'all').length, resources.length);
});

test('search and status filter work together', () => {
  const found = applyFilters(resources, { query: 'api', status: 'in_progress' });
  assert.equal(found.length, 1);
  assert.equal(found[0].technology, 'SQLite');
});

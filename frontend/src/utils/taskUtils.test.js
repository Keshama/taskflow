import { describe, expect, it } from 'vitest';
import { countCompletedTasks, filterTasks, validateTask } from './taskUtils';

const tasks = [
  { title: 'Laporan Praktikum', status: 'done', priority: 'high' },
  { title: 'Tugas Basis Data', status: 'todo', priority: 'medium' },
];

describe('validateTask', () => {
  it('happy path: tugas valid', () => {
    // Arrange
    const task = { title: 'Laporan', dueDate: '2027-01-01' };
    // Act
    const errors = validateTask(task);
    // Assert
    expect(errors).toEqual({});
  });

  it('edge case: judul tepat 150 karakter diterima', () => {
    const task = { title: 'a'.repeat(150) };
    const errors = validateTask(task);
    expect(errors).toEqual({});
  });

  it('invalid input: judul spasi dan tanggal palsu', () => {
    const task = { title: '   ', dueDate: '2027-02-30' };
    const errors = validateTask(task);
    expect(Object.keys(errors)).toEqual(['title', 'dueDate']);
  });
});

describe('filterTasks', () => {
  it('happy path: cari tanpa peduli huruf besar', () => {
    const filters = { search: 'laporan' };
    const result = filterTasks(tasks, filters);
    expect(result).toEqual([tasks[0]]);
  });

  it('edge case: tanpa filter mengembalikan semua', () => {
    const filters = {};
    const result = filterTasks(tasks, filters);
    expect(result).toHaveLength(2);
  });

  it('invalid input: bukan array', () => {
    const input = null;
    const result = filterTasks(input);
    expect(result).toEqual([]);
  });
});

describe('countCompletedTasks', () => {
  it('happy path: menghitung tugas done', () => {
    const input = tasks;
    const total = countCompletedTasks(input);
    expect(total).toBe(1);
  });

  it('edge case: array kosong', () => {
    const input = [];
    const total = countCompletedTasks(input);
    expect(total).toBe(0);
  });

  it('invalid input: data rusak', () => {
    const input = [null, undefined, {}];
    const total = countCompletedTasks(input);
    expect(total).toBe(0);
  });
});
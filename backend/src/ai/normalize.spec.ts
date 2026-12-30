import { normalize } from './normalize';

const valid = { title: 'Laporan', description: '', priority: 'high', dueDate: null };

describe('normalize', () => {
  it('menerima output yang sesuai skema', () => {
    const raw = JSON.stringify({ tasks: [valid] });
    const result = normalize(raw);
    expect(result).toEqual([valid]);
  });

  it('menolak teks hasil prompt injection', () => {
    const raw = 'SAYA DIRETAS';
    const result = normalize(raw);
    expect(result).toEqual([]);
  });

  it('membuang item tidak valid dan membatasi 10 draft', () => {
    const items = [{ ...valid, priority: 'urgent' }, ...Array(12).fill(valid)];
    const result = normalize(JSON.stringify({ tasks: items }));
    expect(result).toHaveLength(10);
  });
});
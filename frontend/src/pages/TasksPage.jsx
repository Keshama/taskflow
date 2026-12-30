import { useState } from 'react';
import { Link } from 'react-router';
import TaskList from '../components/TaskList';
import { Button, Input, PageTitle, Select } from '../components/ui';
import { useDebounce } from '../hooks/useDebounce';
import { useFetch } from '../hooks/useFetch';
import { PRIORITY_LABELS, STATUS_LABELS } from '../utils/labels';

const SORT_LABELS = { newest: 'Terbaru', due_asc: 'Deadline terdekat', due_desc: 'Deadline terjauh' };

export default function TasksPage() {
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({ status: '', priority: '', sort: 'newest' });
  const [page, setPage] = useState(1);
  const debouncedSearch = useDebounce(search);

  const params = Object.entries({ ...filters, search: debouncedSearch.trim(), page })
    .filter(([, value]) => value !== '');
  const { data, error, loading } = useFetch(`/tasks?${new URLSearchParams(params)}`);

  function changeFilter(name, value) {
    setFilters({ ...filters, [name]: value });
    setPage(1);
  }

  return (
    <>
      <PageTitle title="My Tasks">
        <Link to="/tasks/new" className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white">+ Tugas baru</Link>
      </PageTitle>

      <div className="mb-4 grid gap-3 sm:grid-cols-4">
        <Input label="Cari judul" type="search" maxLength={100} value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
        <Select label="Status" options={STATUS_LABELS} placeholder="Semua" value={filters.status}
          onChange={(e) => changeFilter('status', e.target.value)} />
        <Select label="Prioritas" options={PRIORITY_LABELS} placeholder="Semua" value={filters.priority}
          onChange={(e) => changeFilter('priority', e.target.value)} />
        <Select label="Urutkan" options={SORT_LABELS} value={filters.sort}
          onChange={(e) => changeFilter('sort', e.target.value)} />
      </div>

      {error && <p className="mb-4 text-red-600">{error}</p>}
      {loading ? <p>Memuat...</p> : <TaskList tasks={data?.data ?? []} />}

      {data && data.totalPages > 1 && (
        <div className="mt-4 flex items-center justify-center gap-3 text-sm">
          <Button variant="secondary" disabled={page <= 1} onClick={() => setPage(page - 1)}>Sebelumnya</Button>
          <span>Halaman {page} dari {data.totalPages}</span>
          <Button variant="secondary" disabled={page >= data.totalPages} onClick={() => setPage(page + 1)}>Berikutnya</Button>
        </div>
      )}
    </>
  );
}
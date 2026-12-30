import { Link } from 'react-router';
import TaskList from '../components/TaskList';
import { Input, PageTitle, Select } from '../components/ui';
import { PRIORITY_LABELS, STATUS_LABELS } from '../utils/labels';

export default function TasksPage() {
  return (
    <>
      <PageTitle title="My Tasks">
        <Link to="/tasks/new" className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white">+ Tugas baru</Link>
      </PageTitle>
      <div className="mb-4 grid gap-3 sm:grid-cols-4">
        <Input label="Cari judul" type="search" />
        <Select label="Status" options={STATUS_LABELS} placeholder="Semua" />
        <Select label="Prioritas" options={PRIORITY_LABELS} placeholder="Semua" />
        <Select label="Urutkan" options={{ newest: 'Terbaru', due_asc: 'Deadline terdekat', due_desc: 'Deadline terjauh' }} />
      </div>
      <TaskList tasks={[]} />
    </>
  );
}
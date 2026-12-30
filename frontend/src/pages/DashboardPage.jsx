import TaskList from '../components/TaskList';
import { Card, PageTitle } from '../components/ui';
import { useFetch } from '../hooks/useFetch';
import { countCompletedTasks } from '../utils/taskUtils';
const STATS = [
  ['total', 'Total'],
  ['todo', 'To Do'],
  ['inProgress', 'In Progress'],
  ['done', 'Done'],
];

export default function DashboardPage() {
  const stats = useFetch('/tasks/stats');
  const recent = useFetch('/tasks?limit=5');
  const error = stats.error || recent.error;

  return (
    <>
      <PageTitle title="Dashboard" />
      {error && <p className="mb-4 text-red-600">{error}</p>}
      <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {STATS.map(([key, label]) => (
          <Card key={key}>
            <p className="text-sm text-slate-500">{label}</p>
            <p className="text-3xl font-bold text-slate-900">{stats.data?.[key] ?? '-'}</p>
          </Card>
        ))}
      </div>
      <h2 className="mb-3 font-semibold">Tugas terbaru</h2>
      <p className="mb-3 text-sm text-slate-500">
        {countCompletedTasks(recent.data?.data)} tugas terbaru sudah selesai
      </p>
      {recent.loading ? <p>Memuat...</p> : <TaskList tasks={recent.data?.data ?? []} />}
    </>
  );
}
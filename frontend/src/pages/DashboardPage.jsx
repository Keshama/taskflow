import TaskList from '../components/TaskList';
import { Card, PageTitle } from '../components/ui';

export default function DashboardPage() {
  const stats = ['Total', 'To Do', 'In Progress', 'Done'];

  return (
    <>
      <PageTitle title="Dashboard" />
      <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((label) => (
          <Card key={label}>
            <p className="text-sm text-slate-500">{label}</p>
            <p className="text-3xl font-bold text-slate-900">-</p>
          </Card>
        ))}
      </div>
      <h2 className="mb-3 font-semibold">Tugas terbaru</h2>
      <TaskList tasks={[]} />
    </>
  );
}
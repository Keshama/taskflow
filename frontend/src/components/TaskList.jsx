import { Link } from 'react-router';
import { PRIORITY_LABELS, STATUS_LABELS } from '../utils/labels';
import { Card } from './ui';

export default function TaskList({ tasks }) {
  if (tasks.length === 0) {
    return <Card className="text-center text-slate-500">Belum ada tugas.</Card>;
  }

  return (
    <ul className="space-y-3">
      {tasks.map((task) => (
        <li key={task.id}>
          <Link to={`/tasks/${task.id}`}>
            <Card className="flex flex-wrap items-center justify-between gap-2 hover:border-emerald-500">
              <div>
                <p className="font-semibold text-slate-900">{task.title}</p>
                <p className="text-sm text-slate-500">Deadline: {task.dueDate ?? '-'}</p>
              </div>
              <div className="flex gap-2 text-xs">
                <span className="rounded-full bg-slate-100 px-3 py-1">{PRIORITY_LABELS[task.priority]}</span>
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-emerald-800">{STATUS_LABELS[task.status]}</span>
              </div>
            </Card>
          </Link>
        </li>
      ))}
    </ul>
  );
}
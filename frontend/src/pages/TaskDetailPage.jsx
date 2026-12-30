import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { Button, Card, PageTitle, Select } from '../components/ui';
import { useFetch } from '../hooks/useFetch';
import { api } from '../services/api';
import { PRIORITY_LABELS, STATUS_LABELS } from '../utils/labels';

export default function TaskDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: task, error, loading, reload } = useFetch(`/tasks/${id}`);
  const [actionError, setActionError] = useState('');

  async function changeStatus(status) {
    setActionError('');
    try {
      await api(`/tasks/${id}`, { method: 'PATCH', body: { status } });
      reload();
    } catch (err) {
      setActionError(err.message);
    }
  }

  async function handleDelete() {
    if (!window.confirm('Hapus tugas ini?')) return;
    try {
      await api(`/tasks/${id}`, { method: 'DELETE' });
      navigate('/tasks');
    } catch (err) {
      setActionError(err.message);
    }
  }

  if (loading) return <p>Memuat...</p>;
  if (error) return <p className="text-red-600">{error}</p>;

  return (
    <>
      <PageTitle title="Detail Tugas">
        <Link className="text-sm font-medium text-emerald-700" to={`/tasks/${id}/edit`}>Edit</Link>
      </PageTitle>
      {actionError && <p className="mb-4 text-red-600">{actionError}</p>}
      <Card className="space-y-4">
        <h2 className="text-xl font-semibold">{task.title}</h2>
        <p className="whitespace-pre-wrap text-slate-600">{task.description || 'Tanpa deskripsi'}</p>
        <p className="text-sm text-slate-500">
          Prioritas: {PRIORITY_LABELS[task.priority]} · Deadline: {task.dueDate ?? '-'}
        </p>
        <Select label="Status" options={STATUS_LABELS} value={task.status}
          onChange={(e) => changeStatus(e.target.value)} />
        <Button variant="danger" onClick={handleDelete}>Hapus</Button>
      </Card>
    </>
  );
}
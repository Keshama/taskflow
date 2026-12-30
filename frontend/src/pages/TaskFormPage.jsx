import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import TaskForm from '../components/TaskForm';
import { PageTitle } from '../components/ui';
import { useFetch } from '../hooks/useFetch';
import { api } from '../services/api';

export default function TaskFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const task = useFetch(id ? `/tasks/${id}` : null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(values) {
    setSaving(true);
    setError('');
    try {
      const saved = await api(id ? `/tasks/${id}` : '/tasks', {
        method: id ? 'PATCH' : 'POST',
        body: values,
      });
      navigate(`/tasks/${saved.id}`);
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  if (task.loading) return <p>Memuat...</p>;
  if (task.error) return <p className="text-red-600">{task.error}</p>;

  return (
    <>
      <PageTitle title={id ? 'Edit Tugas' : 'Tambah Tugas'} />
      {error && <p className="mb-4 text-red-600">{error}</p>}
      <TaskForm initial={id ? task.data : {}} onSubmit={handleSubmit} loading={saving} />
    </>
  );
}
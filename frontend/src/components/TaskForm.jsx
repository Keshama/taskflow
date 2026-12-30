import { PRIORITY_LABELS, STATUS_LABELS } from '../utils/labels';
import { Button, Card, Input, Select, Textarea } from './ui';
import { useState } from 'react';
import { validateTask } from '../utils/taskUtils';

export default function TaskForm({ initial = {}, onSubmit, loading }) {
  const [errors, setErrors] = useState({});

  function handleSubmit(event) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.target));
    const found = validateTask(data);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    onSubmit?.({ ...data, dueDate: data.dueDate || null });
  }

  return (
    <Card>
      <form onSubmit={handleSubmit} className="space-y-4">
        {Object.values(errors).map((message) => (
          <p key={message} className="text-sm text-red-600">{message}</p>
        ))}
        <Input label="Judul" name="title" required maxLength={150} defaultValue={initial.title} />
        <Textarea label="Deskripsi" name="description" maxLength={2000} defaultValue={initial.description ?? ''} />
        <div className="grid gap-4 sm:grid-cols-3">
          <Select label="Prioritas" name="priority" options={PRIORITY_LABELS} defaultValue={initial.priority ?? 'medium'} />
          <Select label="Status" name="status" options={STATUS_LABELS} defaultValue={initial.status ?? 'todo'} />
          <Input label="Deadline" name="dueDate" type="date" defaultValue={initial.dueDate ?? ''} />
        </div>
        <Button disabled={loading}>{loading ? 'Menyimpan...' : 'Simpan'}</Button>
      </form>
    </Card>
  );
}
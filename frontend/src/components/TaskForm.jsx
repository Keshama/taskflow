import { PRIORITY_LABELS, STATUS_LABELS } from '../utils/labels';
import { Button, Card, Input, Select, Textarea } from './ui';

export default function TaskForm({ initial = {}, onSubmit, loading }) {
  function handleSubmit(event) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.target));
    onSubmit?.({ ...data, dueDate: data.dueDate || null });
  }

  return (
    <Card>
      <form onSubmit={handleSubmit} className="space-y-4">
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
import { useState } from 'react';
import TaskForm from '../components/TaskForm';
import { Button, Card, PageTitle, Textarea } from '../components/ui';
import { api } from '../services/api';

function DraftCard({ draft, onRemove }) {
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');

  async function save(values) {
    setSaving(true);
    setError('');
    try {
      await api('/tasks', { method: 'POST', body: values });
      setSaved(true);
    } catch (err) {
      setError(err.message);
    }
    setSaving(false);
  }

  if (saved) {
    return <Card className="text-emerald-700">Tugas "{draft.title}" tersimpan.</Card>;
  }

  return (
    <div className="space-y-2">
      {error && <p className="text-red-600">{error}</p>}
      <TaskForm initial={draft} onSubmit={save} loading={saving} />
      <Button variant="secondary" onClick={onRemove}>Buang draft</Button>
    </div>
  );
}

export default function AiPage() {
  const [text, setText] = useState('');
  const [drafts, setDrafts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function generate() {
    setLoading(true);
    setError('');
    setDrafts([]);
    try {
      const today = new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD lokal
      const data = await api('/ai/generate-tasks', { method: 'POST', body: { text, today } });
      setDrafts(data.drafts.map((draft) => ({ ...draft, key: crypto.randomUUID() })));
      setError(data.message ?? '');
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  }

  return (
    <>
      <PageTitle title="AI Task Generator" />
      <Card className="mb-6 space-y-4">
        <Textarea label="Ceritakan tugasmu" maxLength={1000} value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Besok harus selesaikan laporan praktikum..." />
        <Button onClick={generate} disabled={loading || text.trim().length < 5}>
          {loading ? 'Membuat draft...' : 'Buat draft'}
        </Button>
        {error && <p className="text-red-600">{error}</p>}
      </Card>

      <div className="space-y-4">
        {drafts.map((draft) => (
          <DraftCard key={draft.key} draft={draft}
            onRemove={() => setDrafts((list) => list.filter((d) => d.key !== draft.key))} />
        ))}
      </div>
    </>
  );
}
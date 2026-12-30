export const MAX_DRAFTS = 10;

export interface TaskDraft {
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
  dueDate: string | null;
}

function isValidDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  // menolak tanggal palsu seperti 2027-02-30
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}

function toDraft(item: unknown): TaskDraft | null {
  if (typeof item !== 'object' || item === null) return null;
  const { title, description, priority, dueDate } = item as Record<string, unknown>;

  if (typeof title !== 'string' || !title.trim()) return null;
  if (typeof description !== 'string') return null;
  if (priority !== 'low' && priority !== 'medium' && priority !== 'high') return null;
  if (dueDate !== null && (typeof dueDate !== 'string' || !isValidDate(dueDate))) return null;

  return {
    title: title.trim().slice(0, 150),
    description: description.trim().slice(0, 2000),
    priority,
    dueDate,
  };
}

export function normalize(raw: string): TaskDraft[] {
  try {
    const parsed = JSON.parse(raw) as { tasks?: unknown };
    if (!Array.isArray(parsed?.tasks)) return [];
    return parsed.tasks
      .map(toDraft)
      .filter((draft): draft is TaskDraft => draft !== null)
      .slice(0, MAX_DRAFTS);
  } catch {
    return [];
  }
}
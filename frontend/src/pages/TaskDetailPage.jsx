import { Link, useParams } from 'react-router';
import { Card, PageTitle } from '../components/ui';

export default function TaskDetailPage() {
  const { id } = useParams();
  return (
    <>
      <PageTitle title="Detail Tugas">
        <Link className="text-sm font-medium text-emerald-700" to={`/tasks/${id}/edit`}>Edit</Link>
      </PageTitle>
      <Card className="text-slate-500">Data tugas #{id} dimuat di tahap 7.</Card>
    </>
  );
}
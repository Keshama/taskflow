import { useParams } from 'react-router';
import TaskForm from '../components/TaskForm';
import { PageTitle } from '../components/ui';

export default function TaskFormPage() {
  const { id } = useParams();
  return (
    <>
      <PageTitle title={id ? 'Edit Tugas' : 'Tambah Tugas'} />
      <TaskForm />
    </>
  );
}
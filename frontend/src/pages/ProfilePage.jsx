import { Button, Card, PageTitle } from '../components/ui';

export default function ProfilePage() {
  return (
    <>
      <PageTitle title="Profile" />
      <Card className="space-y-4">
        <p className="text-slate-500">Data akun muncul setelah terhubung ke backend.</p>
        <Button variant="danger">Logout</Button>
      </Card>
    </>
  );
}
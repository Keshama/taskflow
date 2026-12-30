import { Button, Card, PageTitle } from '../components/ui';
import { useAuth } from '../context/AuthContext';

export default function ProfilePage() {
  const { user, logout } = useAuth();

  return (
    <>
      <PageTitle title="Profile" />
      <Card className="space-y-4">
        <div>
          <p className="font-semibold text-slate-900">{user.name}</p>
          <p className="text-slate-500">{user.email}</p>
        </div>
        <Button variant="danger" onClick={logout}>Logout</Button>
      </Card>
    </>
  );
}
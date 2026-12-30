import { useState } from 'react';
import { Link } from 'react-router';
import { useAuth } from '../context/AuthContext';
import { Button, Card, Input } from './ui';

export default function AuthForm({ mode }) {
  const isRegister = mode === 'register';
  const { authenticate } = useAuth();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setLoading(true);
    try {
      await authenticate(mode, Object.fromEntries(new FormData(event.target)));
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  }

  return (
    <div className="grid min-h-screen place-items-center bg-slate-900 p-4">
      <Card className="w-full max-w-sm">
        <h1 className="mb-4 text-2xl font-bold">{isRegister ? 'Buat akun' : 'Masuk ke TaskFlow'}</h1>
        {error && <p className="mb-3 text-sm text-red-600">{error}</p>}
        <form onSubmit={handleSubmit} className="space-y-4">
          {isRegister && <Input label="Nama" name="name" required maxLength={100} />}
          <Input label="Email" name="email" type="email" required />
          <Input label="Password" name="password" type="password" required minLength={isRegister ? 8 : undefined} maxLength={72} />
          <Button className="w-full" disabled={loading}>
            {loading ? 'Memproses...' : isRegister ? 'Register' : 'Login'}
          </Button>
        </form>
        <p className="mt-4 text-center text-sm text-slate-600">
          {isRegister ? 'Sudah punya akun? ' : 'Belum punya akun? '}
          <Link className="font-medium text-emerald-700" to={isRegister ? '/login' : '/register'}>
            {isRegister ? 'Login' : 'Register'}
          </Link>
        </p>
      </Card>
    </div>
  );
}
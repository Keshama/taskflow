
import { NavLink, Outlet } from 'react-router';
import { Suspense, useState } from 'react';

const menu = [
  { to: '/', label: 'Dashboard' },
  { to: '/tasks', label: 'My Tasks' },
  { to: '/ai', label: 'AI Generator' },
  { to: '/profile', label: 'Profile' },
];

export default function Layout() {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 md:flex">
      <aside className={`${open ? 'block' : 'hidden'} fixed inset-y-0 left-0 z-20 w-60 bg-slate-900 p-4 md:static md:block`}>
        <p className="mb-6 text-xl font-bold text-emerald-400">TaskFlow</p>
        <nav className="space-y-1">
          {menu.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `block rounded-lg px-3 py-2 text-sm ${isActive ? 'bg-emerald-600 text-white' : 'text-slate-300 hover:bg-slate-800'}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      {open && (
        <div className="fixed inset-0 z-10 bg-black/40 md:hidden" onClick={() => setOpen(false)} />
      )}

      <div className="min-w-0 flex-1">
        <header className="flex items-center gap-3 border-b border-slate-200 bg-white px-4 py-3">
          <button className="text-2xl md:hidden" onClick={() => setOpen(true)} aria-label="Buka menu">☰</button>
          <span className="font-medium text-slate-700">Kelola tugasmu</span>
        </header>
        <main className="mx-auto max-w-5xl p-4 md:p-8">
          <Suspense fallback={<p>Memuat...</p>}>
            <Outlet />
          </Suspense>
        </main>
      </div>
    </div>
  );
}
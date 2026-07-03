import { LogOut, User } from 'lucide-react';
import { useState } from 'react';

export default function AccountPage({ user, login, register, logout }) {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: 'admin@ajkfurniture.com', password: 'Admin123!' });
  const [error, setError] = useState('');

  async function submit(event) {
    event.preventDefault();
    setError('');
    try {
      if (mode === 'login') await login(form.email, form.password);
      else await register(form);
    } catch (err) {
      setError(err.message);
    }
  }

  if (user) {
    return (
      <main className="mx-auto max-w-3xl px-6 py-14 sm:px-10">
        <div className="rounded-[32px] border border-border bg-white p-10 shadow-soft">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-slate-100 text-slate-900">
                <User size={28} />
              </div>
              <div>
                <h2 className="text-3xl font-semibold text-slate-900">{user.name}</h2>
                <p className="text-sm text-slate-500">{user.email} · {user.role}</p>
              </div>
            </div>
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-3xl border border-border bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-900 transition hover:border-accent hover:text-accent"
              onClick={logout}
            >
              <LogOut size={18} />
              Sign out
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-4xl px-6 py-14 sm:px-10">
      <div className="grid gap-10 rounded-[32px] border border-border bg-white p-8 shadow-soft lg:grid-cols-[1fr_0.95fr]">
        <section className="space-y-6">
          <p className="text-xs uppercase tracking-[0.3em] text-amber-600">Customer and admin access</p>
          <h1 className="text-4xl font-semibold text-slate-900">Sign in to AJK FURNITURE</h1>
          <p className="max-w-xl text-sm leading-7 text-slate-600">
            Use the admin demo account to manage the dashboard, or create a customer account for shopping.
          </p>
        </section>

        <form className="space-y-5" onSubmit={submit}>
          <div className="rounded-[28px] border border-border bg-slate-50 p-2">
            <button
              type="button"
              className={`w-1/2 rounded-[26px] px-5 py-4 text-sm font-semibold transition ${mode === 'login' ? 'bg-white text-slate-900' : 'text-slate-500'}`}
              onClick={() => setMode('login')}
            >
              Login
            </button>
            <button
              type="button"
              className={`w-1/2 rounded-[26px] px-5 py-4 text-sm font-semibold transition ${mode === 'register' ? 'bg-white text-slate-900' : 'text-slate-500'}`}
              onClick={() => setMode('register')}
            >
              Register
            </button>
          </div>

          {mode === 'register' && (
            <label className="grid gap-2 text-sm text-slate-700">
              Name
              <input
                value={form.name}
                onChange={(event) => setForm({ ...form, name: event.target.value })}
                required
                className="rounded-3xl border border-border bg-white px-4 py-4 text-sm text-slate-900 outline-none focus:border-accent focus:ring-2 focus:ring-amber-100"
              />
            </label>
          )}

          <label className="grid gap-2 text-sm text-slate-700">
            Email
            <input
              type="email"
              value={form.email}
              onChange={(event) => setForm({ ...form, email: event.target.value })}
              required
              className="rounded-3xl border border-border bg-white px-4 py-4 text-sm text-slate-900 outline-none focus:border-accent focus:ring-2 focus:ring-amber-100"
            />
          </label>

          <label className="grid gap-2 text-sm text-slate-700">
            Password
            <input
              type="password"
              value={form.password}
              onChange={(event) => setForm({ ...form, password: event.target.value })}
              required
              className="rounded-3xl border border-border bg-white px-4 py-4 text-sm text-slate-900 outline-none focus:border-accent focus:ring-2 focus:ring-amber-100"
            />
          </label>

          {error && <p className="rounded-3xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p>}

          <button
            type="submit"
            className="w-full rounded-3xl bg-slate-900 px-6 py-4 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Continue
          </button>
        </form>
      </div>
    </main>
  );
}

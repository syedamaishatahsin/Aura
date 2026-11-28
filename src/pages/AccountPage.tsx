import { useState } from 'react';
import { useStore } from '@/src/store/useStore';
import { formatMoney } from '@/src/lib/utils/format';
import { Button } from '@/src/components/ui/Button';

export function AccountPage() {
  const customer = useStore((s) => s.customer);
  const signIn = useStore((s) => s.signInDemoCustomer);
  const signOut = useStore((s) => s.signOutCustomer);
  const currency = useStore((s) => s.currency);

  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (mode === 'register' && (!firstName.trim() || !lastName.trim())) {
      setError('Please enter your first and last name.');
      return;
    }
    signIn(email.trim(), firstName.trim() || 'Claire', lastName.trim() || 'Beaumont');
  };

  return (
    <div className="bg-[#FAF8F3] min-h-[65vh]">
      <section className="bg-[#F0EAE0] border-b border-[#E5DDD0] py-14 md:py-20">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10">
          <p className="eyebrow text-[#8A6D3B] mb-3">Client Atelier</p>
          <h1 className="font-display text-4xl md:text-6xl text-[#292725]">
            {customer ? `Welcome, ${customer.firstName}` : 'Your Account'}
          </h1>
        </div>
      </section>

      <div className="max-w-[1360px] mx-auto px-5 md:px-10 py-14">
        {customer ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 border border-[#E5DDD0] p-6 md:p-8 h-fit">
              <p className="eyebrow text-[#8A6D3B] mb-3">Profile Details</p>
              <p className="font-display text-2xl text-[#292725] mb-1">
                {customer.firstName} {customer.lastName}
              </p>
              <p className="text-[14px] text-[#68625B] mb-6">{customer.email}</p>
              <Button variant="secondary" size="sm" onClick={signOut}>
                Sign Out
              </Button>
            </div>

            <div className="lg:col-span-8">
              <h2 className="font-display text-3xl text-[#292725] pb-4 mb-6 border-b border-[#E5DDD0]">
                Order History
              </h2>
              <div className="space-y-4">
                {customer.orders.map((order) => (
                  <article
                    key={order.id}
                    className="border border-[#E5DDD0] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center gap-3 text-[13px] text-[#68625B] mb-1.5">
                        <span className="font-semibold text-[#292725] tabular-nums">
                          {order.orderNumber}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{order.date}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#8A6D3B]">{order.status}</span>
                      </div>
                      <p className="text-[14px] text-[#292725]">{order.itemsSummary}</p>
                    </div>
                    <p className="font-display text-2xl text-[#292725] tabular-nums shrink-0">
                      {formatMoney(order.totalUsd, currency)}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="max-w-md mx-auto border border-[#E5DDD0] p-8 md:p-10 bg-[#FAF8F3]">
            <div className="flex border-b border-[#E5DDD0] mb-8">
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setError('');
                }}
                className={`flex-1 pb-3 text-[12px] uppercase tracking-[0.14em] font-semibold border-b-2 transition-colors cursor-pointer ${
                  mode === 'login'
                    ? 'border-[#292725] text-[#292725]'
                    : 'border-transparent text-[#68625B]'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('register');
                  setError('');
                }}
                className={`flex-1 pb-3 text-[12px] uppercase tracking-[0.14em] font-semibold border-b-2 transition-colors cursor-pointer ${
                  mode === 'register'
                    ? 'border-[#292725] text-[#292725]'
                    : 'border-transparent text-[#68625B]'
                }`}
              >
                Create Account
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {mode === 'register' && (
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="acc-first" className="block eyebrow text-[#68625B] mb-2">
                      First Name
                    </label>
                    <input
                      id="acc-first"
                      type="text"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      className="w-full bg-[#FAF8F3] border border-[#E5DDD0] px-3.5 py-2.5 text-[14px] text-[#292725] focus:border-[#292725] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="acc-last" className="block eyebrow text-[#68625B] mb-2">
                      Last Name
                    </label>
                    <input
                      id="acc-last"
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      className="w-full bg-[#FAF8F3] border border-[#E5DDD0] px-3.5 py-2.5 text-[14px] text-[#292725] focus:border-[#292725] focus:outline-none"
                    />
                  </div>
                </div>
              )}

              <div>
                <label htmlFor="acc-email" className="block eyebrow text-[#68625B] mb-2">
                  Email Address
                </label>
                <input
                  id="acc-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="claire@example.com"
                  className="w-full bg-[#FAF8F3] border border-[#E5DDD0] px-3.5 py-2.5 text-[14px] text-[#292725] focus:border-[#292725] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="acc-password" className="block eyebrow text-[#68625B] mb-2">
                  Password
                </label>
                <input
                  id="acc-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-[#FAF8F3] border border-[#E5DDD0] px-3.5 py-2.5 text-[14px] text-[#292725] focus:border-[#292725] focus:outline-none"
                />
              </div>

              {error && (
                <p role="alert" className="text-[13px] text-[#93000A]">
                  {error}
                </p>
              )}

              <Button type="submit" variant="primary" size="lg" className="w-full">
                {mode === 'login' ? 'Sign In' : 'Create Account'}
              </Button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

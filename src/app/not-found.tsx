import Link from 'next/link';

export default function NotFound() {
  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden"
      style={{ background: 'var(--bg-primary)' }}
    >
      <div aria-hidden="true" className="pattern-grid absolute inset-0 pointer-events-none" />
      <div className="relative z-10 text-center space-y-6 max-w-md glass-panel rounded-[30px] p-10">
        <div className="relative py-2">
          <span
            className="font-poppins text-[110px] font-extrabold leading-none select-none opacity-[0.06] block"
            style={{ color: 'var(--text-primary)' }}
          >
            404
          </span>
          <span
            className="absolute inset-0 flex items-center justify-center font-poppins text-6xl font-bold text-gradient-accent"
          >
            404
          </span>
        </div>

        <div className="space-y-2">
          <h1 className="font-poppins text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
            Page Not Found
          </h1>
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
        </div>

        <div className="pt-2">
          <Link
            href="/"
            className="btn-primary inline-flex items-center px-7 py-3 rounded-full text-sm font-bold"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

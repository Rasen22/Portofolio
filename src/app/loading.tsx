export default function Loading() {
  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{ background: 'var(--bg-primary)' }}
    >
      <div className="flex flex-col items-center gap-4">
        <div
          className="w-11 h-11 rounded-full animate-spin"
          style={{
            border: '3px solid var(--border-strong)',
            borderTopColor: 'var(--accent)',
          }}
        />
        <p className="text-xs font-mono uppercase tracking-[0.16em]" style={{ color: 'var(--text-muted)' }}>
          Loading studio...
        </p>
      </div>
    </div>
  );
}

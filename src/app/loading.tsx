export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-4">
        <div className="w-9 h-9 rounded-full animate-spin border-2 border-line border-t-accent" />
        <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-muted">
          Loading
        </p>
      </div>
    </div>
  );
}

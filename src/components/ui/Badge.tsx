type BadgeProps = {
  children: React.ReactNode;
  tone?: 'default' | 'accent';
};

export function Badge({ children, tone = 'default' }: BadgeProps) {
  const toneClass =
    tone === 'accent'
      ? 'bg-blue-50 text-blue-700'
      : 'bg-slate-100 text-slate-600';

  return (
    <span
      className={`inline-flex rounded-lg px-3 py-1.5 text-sm font-bold ${toneClass}`}
    >
      {children}
    </span>
  );
}

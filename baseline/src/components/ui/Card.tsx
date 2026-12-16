type CardProps = {
  children: React.ReactNode;
  className?: string;
  tone?: 'plain' | 'tinted';
};

export function Card({ children, className = '', tone = 'plain' }: CardProps) {
  const toneClass = tone === 'tinted' ? 'bg-blue-50/70' : 'bg-white';

  return (
    <article
      className={`rounded-[2rem] ${toneClass} shadow-[0_20px_80px_-54px_rgba(15,23,42,0.55)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_30px_90px_-58px_rgba(15,23,42,0.62)] ${className}`}
    >
      {children}
    </article>
  );
}

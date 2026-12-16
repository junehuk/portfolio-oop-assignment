type ButtonProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: 'primary' | 'secondary' | 'ghost';
};

export function Button({
  className = '',
  variant = 'primary',
  ...props
}: ButtonProps) {
  const variantClass =
    variant === 'primary'
      ? 'bg-blue-600 text-white hover:bg-blue-700'
      : variant === 'secondary'
        ? 'bg-slate-100 text-slate-800 hover:bg-slate-200'
        : 'text-slate-500 hover:bg-slate-100 hover:text-slate-950';

  return (
    <a
      className={`inline-flex min-h-12 items-center justify-center rounded-xl px-6 text-[15px] font-bold transition duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 ${variantClass} ${className}`}
      {...props}
    />
  );
}

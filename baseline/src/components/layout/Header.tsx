import { useEffect, useState } from 'react';

const navItems = [
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Approach', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const updateHeader = () => setIsScrolled(window.scrollY > 12);

    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });

    return () => window.removeEventListener('scroll', updateHeader);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'border-b border-slate-200/80 bg-white/90 shadow-[0_8px_30px_-24px_rgba(15,23,42,0.7)] backdrop-blur-xl'
          : 'border-b border-transparent bg-white/0'
      }`}
    >
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between px-5 transition-all duration-300 ${
          isScrolled ? 'py-3' : 'py-5'
        }`}
      >
        <a
          href="#home"
          className="inline-flex items-center gap-2 text-[15px] font-bold text-slate-950"
          aria-label="홈으로 이동"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-xs font-extrabold text-white">
            JH
          </span>
          이준혁
        </a>

        <a href="#projects" className="inline-flex min-h-11 items-center rounded-xl bg-blue-50 px-4 text-sm font-bold text-blue-700 sm:hidden">프로젝트 보기 ↓</a>

        <div className="hidden items-center gap-8 text-[15px] font-semibold text-slate-500 sm:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition hover:text-blue-600"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}

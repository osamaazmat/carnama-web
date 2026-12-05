import Link from 'next/link';

const links = [
  { href: '/#owners', label: 'Owners' },
  { href: '/#costs', label: 'Costs' },
  { href: '/#workshops', label: 'Workshops' },
  { href: '/posts', label: 'Posts' },
  { href: '/fuel-prices', label: 'Fuel' },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border-subtle bg-background/90 backdrop-blur-md">
      <div className="site-wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex shrink-0 items-center" aria-label="Carnama home">
          <img
            src="/images/carnama-logo.svg"
            alt="Carnama"
            width={156}
            height={45}
            className="logo-mark logo-light h-8 w-[110px] sm:h-9 sm:w-[124px]"
          />
          <img
            src="/images/carnama-logo-dark.svg"
            alt=""
            width={156}
            height={45}
            className="logo-mark logo-dark h-8 w-[110px] sm:h-9 sm:w-[124px]"
          />
        </Link>
        <nav className="hidden items-center gap-7 text-[15px] text-text-secondary md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-text">
              {link.label}
            </Link>
          ))}
        </nav>
        <details className="relative md:hidden">
          <summary className="cursor-pointer list-none text-[14px] font-semibold">
            Menu
          </summary>
          <nav className="absolute right-0 top-10 z-50 flex w-44 flex-col rounded-xl border border-border-subtle bg-surface p-2 shadow-[var(--shadow)]">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-lg px-3 py-2 text-[15px] text-text-secondary hover:bg-surface-muted hover:text-text"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}

import Link from 'next/link';

const links = [
  { href: '/#owners', label: 'Owners' },
  { href: '/#costs', label: 'Costs' },
  { href: '/#workshops', label: 'Workshops' },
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
        <nav className="flex items-center gap-4 text-[14px] text-text-secondary sm:gap-7 sm:text-[15px]">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-text">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

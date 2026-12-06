import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { site } from '../site';
import { BrandMark } from './BrandMark';

const desktopLink = ({ isActive }: { isActive: boolean }) =>
  `rounded-full px-3 py-2 transition-colors duration-200 ${
    isActive ? 'bg-brand/10 text-brand' : 'text-ink/70 hover:bg-black/5 hover:text-ink'
  }`;

const mobileLink = ({ isActive }: { isActive: boolean }) =>
  `flex min-h-11 items-center rounded-xl px-4 text-base font-medium transition-colors ${
    isActive ? 'bg-brand/10 text-brand' : 'text-ink hover:bg-black/5'
  }`;

/** Cabeçalho fixo no topo: marca, menu e, no celular, menu que abre e fecha. */
export function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location.pathname]);

  return (
    <header
      className="sticky top-0 z-40 border-b border-line bg-white/85 backdrop-blur-md"
      data-ab-id="header"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <NavLink
          to="/"
          className="font-display text-lg font-bold tracking-tight text-brand"
          data-ab-id="header-logo"
        >
          <BrandMark name={site.name} />
        </NavLink>
        <nav
          className="hidden items-center gap-1 text-sm font-medium md:flex"
          aria-label="Menu principal"
          data-ab-id="header-nav"
        >
          {site.nav.map((item) => (
            <NavLink key={item.path} to={item.path} end={item.path === '/'} className={desktopLink}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <button
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-xl text-ink transition-colors hover:bg-black/5 md:hidden"
          aria-expanded={open}
          aria-controls="menu-celular"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setOpen((v) => !v)}
          data-ab-id="header-menu-botao"
        >
          {open ? (
            <X aria-hidden="true" className="size-6" />
          ) : (
            <Menu aria-hidden="true" className="size-6" />
          )}
        </button>
      </div>
      {open && (
        <nav
          id="menu-celular"
          aria-label="Menu principal"
          className="border-t border-line bg-white px-4 pt-2 pb-4 shadow-lift md:hidden"
          data-ab-id="header-nav-celular"
        >
          <ul className="flex flex-col gap-1">
            {site.nav.map((item) => (
              <li key={item.path}>
                <NavLink to={item.path} end={item.path === '/'} className={mobileLink}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

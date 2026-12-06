import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { site } from '../site';
import { BrandMark } from './BrandMark';

const whatsappHref = (digits: string) => {
  const d = digits.replace(/\D/g, '');
  return d ? `https://wa.me/${d.length <= 11 ? `55${d}` : d}` : '';
};

/** Rodapé completo: marca e frase, menu, contato (só o que estiver preenchido) e direitos. */
export function Footer() {
  const { whatsapp, phone, email, address } = site.contact;
  const hasContact = Boolean(whatsapp || phone || email || address);
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line bg-white" data-ab-id="footer">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[2fr_1fr_1fr] lg:px-8">
        <div className="flex flex-col gap-3" data-ab-id="footer-marca">
          <span className="font-display text-xl font-bold tracking-tight text-brand">
            <BrandMark name={site.name} />
          </span>
          <p className="max-w-sm text-sm leading-relaxed text-muted" data-ab-id="footer-frase">
            {site.tagline}
          </p>
        </div>
        <div className="flex flex-col gap-3" data-ab-id="footer-menu">
          <p className="text-xs font-semibold tracking-wider text-ink uppercase">Navegação</p>
          <ul className="flex flex-col gap-2 text-sm">
            {site.nav.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.path === '/'}
                  className="text-muted transition-colors hover:text-brand"
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
        {hasContact && (
          <div className="flex flex-col gap-3" data-ab-id="footer-contato">
            <p className="text-xs font-semibold tracking-wider text-ink uppercase">Contato</p>
            <ul className="flex flex-col gap-2 text-sm text-muted">
              {whatsapp && (
                <li>
                  <a
                    href={whatsappHref(whatsapp)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 transition-colors hover:text-brand"
                  >
                    <MessageCircle aria-hidden="true" className="size-4" />
                    WhatsApp
                  </a>
                </li>
              )}
              {phone && (
                <li>
                  <a
                    href={`tel:${phone.replace(/[^\d+]/g, '')}`}
                    className="inline-flex items-center gap-2 transition-colors hover:text-brand"
                  >
                    <Phone aria-hidden="true" className="size-4" />
                    {phone}
                  </a>
                </li>
              )}
              {email && (
                <li>
                  <a
                    href={`mailto:${email}`}
                    className="inline-flex items-center gap-2 transition-colors hover:text-brand"
                  >
                    <Mail aria-hidden="true" className="size-4" />
                    {email}
                  </a>
                </li>
              )}
              {address && (
                <li className="inline-flex items-start gap-2">
                  <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
                  {address}
                </li>
              )}
            </ul>
          </div>
        )}
      </div>
      <div className="border-t border-line">
        <div
          className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8"
          data-ab-id="footer-text"
        >
          <span>
            © {year} {site.name}. Todos os direitos reservados.
          </span>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted" data-ab-id="footer-creditos">
            <span>Fotos por</span>
            <a href="https://unsplash.com/@iavnt?utm_source=andrade_builder_ai&utm_medium=referral" target="_blank" rel="noreferrer" className="underline hover:text-brand">Ivan Torres</a>,
            <a href="https://unsplash.com/@aurel__lens?utm_source=andrade_builder_ai&utm_medium=referral" target="_blank" rel="noreferrer" className="underline hover:text-brand">Aurélien Lemasson-Théobald</a>,
            <a href="https://unsplash.com/@fabrizio_photopf?utm_source=andrade_builder_ai&utm_medium=referral" target="_blank" rel="noreferrer" className="underline hover:text-brand">Fabrizio Pullara</a> e
            <a href="https://unsplash.com/@amir_v_ali?utm_source=andrade_builder_ai&utm_medium=referral" target="_blank" rel="noreferrer" className="underline hover:text-brand">amirali mirhashemian</a>
            <span>no <a href="https://unsplash.com/?utm_source=andrade_builder_ai&utm_medium=referral" target="_blank" rel="noreferrer" className="underline hover:text-brand">Unsplash</a></span>
          </div>
        </div>
      </div>
    </footer>
  );
}

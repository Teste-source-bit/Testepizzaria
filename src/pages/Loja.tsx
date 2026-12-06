import { ExternalLink, Info, ShoppingBag, Sparkles, Store as StoreIcon } from 'lucide-react';
import { useState } from 'react';
import { store, type StoreItem } from '../lib/store';

/** Foto do produto; se o endereço falhar, mostra o ícone no lugar (sem quadro quebrado). */
function Photo({ item }: { item: StoreItem }) {
  const [failed, setFailed] = useState(false);
  if (!item.foto || failed) {
    return (
      <div
        aria-hidden="true"
        className="flex aspect-square w-full items-center justify-center bg-brand/5 text-brand/50"
      >
        <ShoppingBag className="size-10" />
      </div>
    );
  }
  return (
    <img
      src={item.foto}
      alt={item.nome}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className="aspect-square w-full object-cover transition-transform duration-300 group-hover:scale-105"
    />
  );
}

function ProductCard({ item }: { item: StoreItem }) {
  return (
    <article
      className="group flex flex-col overflow-hidden rounded-card border border-line bg-white shadow-soft transition-shadow duration-300 hover:shadow-lift"
      data-ab-id="loja-item"
    >
      <div className="relative overflow-hidden">
        <Photo item={item} />
        {item.destaque && (
          <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-brand">
            <Sparkles aria-hidden="true" className="size-3.5" />
            Destaque
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <h2
          className="font-display text-lg leading-snug font-semibold text-ink"
          data-ab-id="loja-item-nome"
        >
          {item.nome}
        </h2>
        {item.preco && (
          <p className="text-xl font-bold text-brand" data-ab-id="loja-item-preco">
            {item.preco}
          </p>
        )}
        {item.loja && (
          <p className="inline-flex items-center gap-1.5 text-sm text-muted">
            <StoreIcon aria-hidden="true" className="size-4" />
            {item.loja}
          </p>
        )}
        <a
          href={item.link}
          target="_blank"
          rel="sponsored nofollow noopener noreferrer"
          aria-label={`Comprar ${item.nome}${item.loja ? ` na ${item.loja}` : ''} (abre em outra aba)`}
          className="mt-auto inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-brand-contrast transition-colors duration-200 hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          data-ab-id="loja-item-comprar"
        >
          Comprar
          <ExternalLink aria-hidden="true" className="size-4" />
        </a>
      </div>
    </article>
  );
}

/** Vitrine de produtos com links de afiliado: lista curta, revisada pela pessoa. */
export default function Loja() {
  const itens = [...store.itens].sort((a, b) => Number(b.destaque) - Number(a.destaque));
  return (
    <main data-ab-id="loja">
      <section className="border-b border-line bg-surface">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <h1
            className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl"
            data-ab-id="loja-titulo"
          >
            {store.titulo}
          </h1>
          {store.intro && (
            <p className="max-w-2xl text-lg text-muted" data-ab-id="loja-intro">
              {store.intro}
            </p>
          )}
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        {itens.length === 0 ? (
          <div
            className="flex flex-col items-center gap-3 rounded-card border border-dashed border-black/15 bg-white px-6 py-16 text-center"
            data-ab-id="loja-vazia"
          >
            <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-brand/10 text-brand">
              <ShoppingBag aria-hidden="true" className="size-7" />
            </span>
            <p className="font-display text-lg font-semibold text-ink">
              Nenhum produto por aqui ainda.
            </p>
            <p className="max-w-sm text-sm text-muted">
              Assim que os produtos forem escolhidos, eles aparecem aqui com foto, preço e o botão
              para comprar na loja.
            </p>
          </div>
        ) : (
          <>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" data-ab-id="loja-grade">
              {itens.map((item) => (
                <ProductCard key={item.link} item={item} />
              ))}
            </div>
            <p
              className="mt-10 flex items-start gap-2 rounded-xl bg-surface px-4 py-3 text-sm text-muted"
              data-ab-id="loja-aviso"
            >
              <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
              Alguns links desta página são de afiliado: se você comprar por eles, posso receber uma
              comissão, sem nenhum custo a mais para você. O preço e a disponibilidade são da loja
              parceira.
            </p>
          </>
        )}
      </section>
    </main>
  );
}

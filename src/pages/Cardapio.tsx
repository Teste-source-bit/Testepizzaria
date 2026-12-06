import { useState } from 'react';
import { Flame, Sparkles, UtensilsCrossed, MessageCircle, Heart, Star, CheckCircle2, ChevronRight } from 'lucide-react';

export default function Cardapio() {
  const [categoriaAtiva, setCategoriaAtiva] = useState<'todos' | 'especiais' | 'tradicionais' | 'combos' | 'doces' | 'bordas'>('todos');

  const whatsappBaseUrl = "https://wa.me/?text=Ol%C3%A1%2C%20gostaria%20de%20fazer%20um%20pedido%20na%20Pizza%20Paris%3A%20";

  return (
    <div className="bg-surface min-h-screen text-ink" data-ab-id="cardapio-page">
      {/* Hero do Cardápio */}
      <section className="bg-brand py-16 text-brand-contrast sm:py-20" data-ab-id="cardapio-hero">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-amber-300 backdrop-blur-sm" data-ab-id="cardapio-hero-tag">
            <Sparkles className="size-3.5" aria-hidden="true" />
            Cardápio Artesanal &bull; Forno de Pedra
          </span>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl" data-ab-id="cardapio-hero-titulo">
            Sabores com Alma Parisiense
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-brand-contrast/90 sm:text-lg leading-relaxed" data-ab-id="cardapio-hero-subtitulo">
            Massas leves de fermentação natural de 48 horas, molho de tomate italiano San Marzano e queijos selecionados. Escolha seu sabor e peça diretamente pelo WhatsApp.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3" data-ab-id="cardapio-hero-botoes">
            <a
              href="https://wa.me/?text=Ol%C3%A1%2C%20gostaria%20de%20fazer%20um%20pedido%20na%20Pizza%20Paris"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3 font-semibold text-white shadow-lift transition hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2"
              data-ab-id="cardapio-hero-cta"
            >
              <MessageCircle className="size-5" aria-hidden="true" />
              Pedir pelo WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Filtros de Categoria */}
      <section className="sticky top-16 z-30 border-y border-line bg-white/95 backdrop-blur-md py-4 shadow-sm" data-ab-id="cardapio-filtros-secao">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none" data-ab-id="cardapio-filtros-lista">
            <button
              onClick={() => setCategoriaAtiva('todos')}
              className={`rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap transition-all ${
                categoriaAtiva === 'todos'
                  ? 'bg-brand text-brand-contrast shadow-sm'
                  : 'bg-surface text-ink/70 hover:bg-black/5 hover:text-ink'
              }`}
              data-ab-id="cardapio-filtro-todos"
            >
              Todos os Itens
            </button>
            <button
              onClick={() => setCategoriaAtiva('combos')}
              className={`rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap transition-all ${
                categoriaAtiva === 'combos'
                  ? 'bg-brand text-brand-contrast shadow-sm'
                  : 'bg-surface text-ink/70 hover:bg-black/5 hover:text-ink'
              }`}
              data-ab-id="cardapio-filtro-combos"
            >
              🔥 Combos Imperdíveis
            </button>
            <button
              onClick={() => setCategoriaAtiva('especiais')}
              className={`rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap transition-all ${
                categoriaAtiva === 'especiais'
                  ? 'bg-brand text-brand-contrast shadow-sm'
                  : 'bg-surface text-ink/70 hover:bg-black/5 hover:text-ink'
              }`}
              data-ab-id="cardapio-filtro-especiais"
            >
              Especiais de Paris
            </button>
            <button
              onClick={() => setCategoriaAtiva('tradicionais')}
              className={`rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap transition-all ${
                categoriaAtiva === 'tradicionais'
                  ? 'bg-brand text-brand-contrast shadow-sm'
                  : 'bg-surface text-ink/70 hover:bg-black/5 hover:text-ink'
              }`}
              data-ab-id="cardapio-filtro-tradicionais"
            >
              Tradicionais
            </button>
            <button
              onClick={() => setCategoriaAtiva('doces')}
              className={`rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap transition-all ${
                categoriaAtiva === 'doces'
                  ? 'bg-brand text-brand-contrast shadow-sm'
                  : 'bg-surface text-ink/70 hover:bg-black/5 hover:text-ink'
              }`}
              data-ab-id="cardapio-filtro-doces"
            >
              Pizzas Doces
            </button>
            <button
              onClick={() => setCategoriaAtiva('bordas')}
              className={`rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap transition-all ${
                categoriaAtiva === 'bordas'
                  ? 'bg-brand text-brand-contrast shadow-sm'
                  : 'bg-surface text-ink/70 hover:bg-black/5 hover:text-ink'
              }`}
              data-ab-id="cardapio-filtro-bordas"
            >
              Bordas &amp; Adicionais
            </button>
          </div>
        </div>
      </section>

      {/* Destaque com Imagem: Pizza Paris Supreme */}
      <section className="py-12" data-ab-id="cardapio-destaque-chef">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 items-center rounded-3xl border border-line bg-white p-6 shadow-soft sm:p-8 lg:grid-cols-2 lg:p-10" data-ab-id="cardapio-destaque-card">
            <div className="order-2 lg:order-1" data-ab-id="cardapio-destaque-conteudo">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-3 py-1 text-xs font-bold text-accent" data-ab-id="cardapio-destaque-selo">
                <Star className="size-3.5 fill-accent" aria-hidden="true" />
                A Mais Pedida da Casa
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl" data-ab-id="cardapio-destaque-nome">
                Pizza Tour Eiffel Gourmet
              </h2>
              <p className="mt-3 text-sm text-muted leading-relaxed sm:text-base" data-ab-id="cardapio-destaque-desc">
                Molho pomodoro rústico, mozzarella de búfala derretida, presunto parma curado, lascas de queijo brie francês, folhas de rúcula fresca e fios de mel trufado.
              </p>
              <div className="mt-4 flex items-baseline gap-3" data-ab-id="cardapio-destaque-preco-wrap">
                <span className="font-display text-3xl font-bold text-brand" data-ab-id="cardapio-destaque-preco">
                  R$ 78,90
                </span>
                <span className="text-xs text-muted font-medium" data-ab-id="cardapio-destaque-tamanho">
                  Grande (8 fatias &bull; 35cm)
                </span>
              </div>
              <div className="mt-6 flex flex-wrap gap-3" data-ab-id="cardapio-destaque-acoes">
                <a
                  href={`${whatsappBaseUrl}Gostaria%20de%20pedir%20a%20Pizza%20Tour%20Eiffel%20Gourmet`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 font-semibold text-white shadow-soft transition hover:opacity-95"
                  data-ab-id="cardapio-destaque-botao-whats"
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  Pedir no WhatsApp
                </a>
              </div>
            </div>
            <div className="order-1 lg:order-2 overflow-hidden rounded-2xl bg-brand/10 aspect-[4/3] shadow-inner" data-ab-id="cardapio-destaque-foto-wrap">
              <img
                src="https://images.unsplash.com/photo-1574071318508-1cdbab80d002?ixid=M3wxMTUyNDI3fDB8MXxzZWFyY2h8Mnx8YXJ0aXNhbiUyMHBpenphJTIwZnJlc2hseSUyMGJha2VkfGVufDF8MHx8fDE3OTY1NzUxMDZ8MA&ixlib=rb-4.1.0&w=800&q=80&auto=format&fit=crop"
                alt="Pizza artesanal dourada assada no forno a lenha com queijo derretido e manjericão fresco"
                width={800}
                height={533}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                data-ab-id="cardapio-destaque-img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Seção 1: Combos Promocionais */}
      {(categoriaAtiva === 'todos' || categoriaAtiva === 'combos') && (
        <section className="py-12 bg-white" data-ab-id="cardapio-combos-secao">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 border-b border-line pb-4" data-ab-id="cardapio-combos-header">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-accent" data-ab-id="cardapio-combos-badge">Mais Econômico</span>
                <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl" data-ab-id="cardapio-combos-titulo">
                  Combos Imperdíveis da Pizza Paris
                </h2>
              </div>
              <p className="text-sm text-muted" data-ab-id="cardapio-combos-sub">Perfeito para casais, famílias e reuniões entre amigos</p>
            </div>

            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" data-ab-id="cardapio-combos-grade">
              {/* Combo 1 */}
              <div className="flex flex-col justify-between rounded-2xl border-2 border-accent/30 bg-surface p-6 shadow-soft transition hover:border-accent hover:-translate-y-1" data-ab-id="cardapio-combo-card-1">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-accent text-white px-3 py-1 text-xs font-bold" data-ab-id="cardapio-combo-1-tag">Top 1</span>
                    <span className="text-xs font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md" data-ab-id="cardapio-combo-1-save">Economize R$ 18</span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-bold text-ink" data-ab-id="cardapio-combo-1-nome">Combo Duetto Parisiense</h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed" data-ab-id="cardapio-combo-1-desc">
                    1 Pizza Grande Salgada (qualquer sabor tradicional ou especial) + 1 Refrigerante 2L gelado + 1 Borda recheada de Catupiry original.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-line/60">
                  <div className="flex items-baseline justify-between mb-4">
                    <div>
                      <span className="text-xs text-muted line-through">R$ 96,90</span>
                      <p className="font-display text-2xl font-bold text-brand" data-ab-id="cardapio-combo-1-preco">R$ 78,90</p>
                    </div>
                  </div>
                  <a
                    href={`${whatsappBaseUrl}Quero%20o%20Combo%20Duetto%20Parisiense%20por%20R%24%2078%2C90`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-95"
                    data-ab-id="cardapio-combo-1-btn"
                  >
                    <MessageCircle className="size-4" aria-hidden="true" />
                    Pedir no WhatsApp
                  </a>
                </div>
              </div>

              {/* Combo 2 */}
              <div className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-6 shadow-soft transition hover:border-brand hover:-translate-y-1" data-ab-id="cardapio-combo-card-2">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-brand/10 text-brand px-3 py-1 text-xs font-bold" data-ab-id="cardapio-combo-2-tag">Família</span>
                    <span className="text-xs font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md" data-ab-id="cardapio-combo-2-save">Economize R$ 26</span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-bold text-ink" data-ab-id="cardapio-combo-2-nome">Combo Louvre Família</h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed" data-ab-id="cardapio-combo-2-desc">
                    2 Pizzas Grandes Salgadas + 1 Pizza Broto Doce (Nutella com Morangos ou Romeu e Julieta) + 1 Refrigerante 2L.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-line/60">
                  <div className="flex items-baseline justify-between mb-4">
                    <div>
                      <span className="text-xs text-muted line-through">R$ 154,90</span>
                      <p className="font-display text-2xl font-bold text-brand" data-ab-id="cardapio-combo-2-preco">R$ 128,90</p>
                    </div>
                  </div>
                  <a
                    href={`${whatsappBaseUrl}Quero%20o%20Combo%20Louvre%20Fam%C3%ADlia%20por%20R%24%20128%2C90`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-95"
                    data-ab-id="cardapio-combo-2-btn"
                  >
                    <MessageCircle className="size-4" aria-hidden="true" />
                    Pedir no WhatsApp
                  </a>
                </div>
              </div>

              {/* Combo 3 */}
              <div className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-6 shadow-soft transition hover:border-brand hover:-translate-y-1" data-ab-id="cardapio-combo-card-3">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-brand/10 text-brand px-3 py-1 text-xs font-bold" data-ab-id="cardapio-combo-3-tag">Noite Romântica</span>
                    <span className="text-xs font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md" data-ab-id="cardapio-combo-3-save">Especial</span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-bold text-ink" data-ab-id="cardapio-combo-3-nome">Combo Bistrô &amp; Vinho</h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed" data-ab-id="cardapio-combo-3-desc">
                    1 Pizza Grande Especial Parisiense + 1 Vinho Tinto Fino selecionado da adega + 1 Borda trufada de cortesia.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-line/60">
                  <div className="flex items-baseline justify-between mb-4">
                    <div>
                      <span className="text-xs text-muted line-through">R$ 135,00</span>
                      <p className="font-display text-2xl font-bold text-brand" data-ab-id="cardapio-combo-3-preco">R$ 109,90</p>
                    </div>
                  </div>
                  <a
                    href={`${whatsappBaseUrl}Quero%20o%20Combo%20Bistr%C3%B4%20e%20Vinho%20por%20R%24%20109%2C90`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-95"
                    data-ab-id="cardapio-combo-3-btn"
                  >
                    <MessageCircle className="size-4" aria-hidden="true" />
                    Pedir no WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Seção 2: Pizzas Especiais de Paris */}
      {(categoriaAtiva === 'todos' || categoriaAtiva === 'especiais') && (
        <section className="py-12 bg-surface" data-ab-id="cardapio-especiais-secao">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="border-b border-line pb-4" data-ab-id="cardapio-especiais-header">
              <span className="text-xs font-bold uppercase tracking-wider text-brand" data-ab-id="cardapio-especiais-badge">Criações Exclusivas</span>
              <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl" data-ab-id="cardapio-especiais-titulo">
                Pizzas Especiais Parisienses
              </h2>
              <p className="text-sm text-muted mt-1" data-ab-id="cardapio-especiais-sub">Ingredientes importados e combinações inspiradas na alta gastronomia</p>
            </div>

            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" data-ab-id="cardapio-especiais-grade">
              {/* Especial 1 */}
              <div className="rounded-2xl border border-line bg-white p-6 shadow-sm flex flex-col justify-between" data-ab-id="cardapio-esp-1">
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg font-bold text-ink" data-ab-id="cardapio-esp-1-nome">Brie com Geleia de Pimenta</h3>
                    <span className="font-display text-lg font-bold text-brand" data-ab-id="cardapio-esp-1-preco">R$ 74,90</span>
                  </div>
                  <p className="mt-2 text-sm text-muted leading-relaxed" data-ab-id="cardapio-esp-1-desc">
                    Molho artesanal, mozzarella, fatias generosas de queijo brie, toque de nozes caramelizadas e geleia de pimenta defumada.
                  </p>
                </div>
                <a
                  href={`${whatsappBaseUrl}Gostaria%20de%20pedir%20a%20Pizza%20Brie%20com%20Geleia%20de%20Pimenta`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-brand/10 py-2.5 text-sm font-semibold text-brand transition hover:bg-brand hover:text-white"
                  data-ab-id="cardapio-esp-1-btn"
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  Pedir Pizza
                </a>
              </div>

              {/* Especial 2 */}
              <div className="rounded-2xl border border-line bg-white p-6 shadow-sm flex flex-col justify-between" data-ab-id="cardapio-esp-2">
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg font-bold text-ink" data-ab-id="cardapio-esp-2-nome">Montmartre Quatro Queijos Nobres</h3>
                    <span className="font-display text-lg font-bold text-brand" data-ab-id="cardapio-esp-2-preco">R$ 72,90</span>
                  </div>
                  <p className="mt-2 text-sm text-muted leading-relaxed" data-ab-id="cardapio-esp-2-desc">
                    Molho pelati, mozzarella de cura especial, gorgonzola cremoso, provolone defumado e legítimo Catupiry com orégano fresco.
                  </p>
                </div>
                <a
                  href={`${whatsappBaseUrl}Gostaria%20de%20pedir%20a%20Pizza%20Montmartre%20Quatro%20Queijos`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-brand/10 py-2.5 text-sm font-semibold text-brand transition hover:bg-brand hover:text-white"
                  data-ab-id="cardapio-esp-2-btn"
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  Pedir Pizza
                </a>
              </div>

              {/* Especial 3 */}
              <div className="rounded-2xl border border-line bg-white p-6 shadow-sm flex flex-col justify-between" data-ab-id="cardapio-esp-3">
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg font-bold text-ink" data-ab-id="cardapio-esp-3-nome">Champs-Élysées Alho Poró &amp; Bacon</h3>
                    <span className="font-display text-lg font-bold text-brand" data-ab-id="cardapio-esp-3-preco">R$ 69,90</span>
                  </div>
                  <p className="mt-2 text-sm text-muted leading-relaxed" data-ab-id="cardapio-esp-3-desc">
                    Mozzarella, finas lâminas de alho-poró puxadas na manteiga de ervas, cubos crocantes de bacon e toque de cream cheese.
                  </p>
                </div>
                <a
                  href={`${whatsappBaseUrl}Gostaria%20de%20pedir%20a%20Pizza%20Champs-Elys%C3%A9es`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-brand/10 py-2.5 text-sm font-semibold text-brand transition hover:bg-brand hover:text-white"
                  data-ab-id="cardapio-esp-3-btn"
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  Pedir Pizza
                </a>
              </div>

              {/* Especial 4 */}
              <div className="rounded-2xl border border-line bg-white p-6 shadow-sm flex flex-col justify-between" data-ab-id="cardapio-esp-4">
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg font-bold text-ink" data-ab-id="cardapio-esp-4-nome">Bordeaux Cogumelos &amp; Trufas</h3>
                    <span className="font-display text-lg font-bold text-brand" data-ab-id="cardapio-esp-4-preco">R$ 76,90</span>
                  </div>
                  <p className="mt-2 text-sm text-muted leading-relaxed" data-ab-id="cardapio-esp-4-desc">
                    Molho rústico, mozzarella especial, mix de cogumelos paris e shimeji salteados no azeite trufado e folhas de manjericão.
                  </p>
                </div>
                <a
                  href={`${whatsappBaseUrl}Gostaria%20de%20pedir%20a%20Pizza%20Bordeaux%20Cogumelos`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-brand/10 py-2.5 text-sm font-semibold text-brand transition hover:bg-brand hover:text-white"
                  data-ab-id="cardapio-esp-4-btn"
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  Pedir Pizza
                </a>
              </div>

              {/* Especial 5 */}
              <div className="rounded-2xl border border-line bg-white p-6 shadow-sm flex flex-col justify-between" data-ab-id="cardapio-esp-5">
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg font-bold text-ink" data-ab-id="cardapio-esp-5-nome">Pomodoro &amp; Pesto Genovês</h3>
                    <span className="font-display text-lg font-bold text-brand" data-ab-id="cardapio-esp-5-preco">R$ 68,90</span>
                  </div>
                  <p className="mt-2 text-sm text-muted leading-relaxed" data-ab-id="cardapio-esp-5-desc">
                    Base de mozzarella fresca, tomatinhos sweet grape confitados, pesto caseiro de manjericão fresco e queijo parmesão ralado na hora.
                  </p>
                </div>
                <a
                  href={`${whatsappBaseUrl}Gostaria%20de%20pedir%20a%20Pizza%20Pomodoro%20e%20Pesto`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-brand/10 py-2.5 text-sm font-semibold text-brand transition hover:bg-brand hover:text-white"
                  data-ab-id="cardapio-esp-5-btn"
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  Pedir Pizza
                </a>
              </div>

              {/* Especial 6 */}
              <div className="rounded-2xl border border-line bg-white p-6 shadow-sm flex flex-col justify-between" data-ab-id="cardapio-esp-6">
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg font-bold text-ink" data-ab-id="cardapio-esp-6-nome">Parma com Rúcula &amp; Grana Padano</h3>
                    <span className="font-display text-lg font-bold text-brand" data-ab-id="cardapio-esp-6-preco">R$ 77,90</span>
                  </div>
                  <p className="mt-2 text-sm text-muted leading-relaxed" data-ab-id="cardapio-esp-6-desc">
                    Molho pelati artesanal, mozzarella, presunto cru tipo Parma maturado por 12 meses, rúcula baby fresca e lascas de Grana Padano.
                  </p>
                </div>
                <a
                  href={`${whatsappBaseUrl}Gostaria%20de%20pedir%20a%20Pizza%20Parma%20com%20R%C3%BAcula`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-brand/10 py-2.5 text-sm font-semibold text-brand transition hover:bg-brand hover:text-white"
                  data-ab-id="cardapio-esp-6-btn"
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  Pedir Pizza
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Seção 3: Pizzas Tradicionais */}
      {(categoriaAtiva === 'todos' || categoriaAtiva === 'tradicionais') && (
        <section className="py-12 bg-white" data-ab-id="cardapio-tradicionais-secao">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="border-b border-line pb-4" data-ab-id="cardapio-trad-header">
              <span className="text-xs font-bold uppercase tracking-wider text-accent" data-ab-id="cardapio-trad-badge">Os Clássicos Imperdíveis</span>
              <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl" data-ab-id="cardapio-trad-titulo">
                Pizzas Tradicionais
              </h2>
              <p className="text-sm text-muted mt-1" data-ab-id="cardapio-trad-sub">Receitas clássicas preparadas com massa de fermentação lenta</p>
            </div>

            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" data-ab-id="cardapio-trad-grade">
              {/* Trad 1 */}
              <div className="rounded-2xl border border-line bg-surface p-6 shadow-sm flex flex-col justify-between" data-ab-id="cardapio-trad-1">
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg font-bold text-ink" data-ab-id="cardapio-trad-1-nome">Calabresa Artesanal</h3>
                    <span className="font-display text-lg font-bold text-brand" data-ab-id="cardapio-trad-1-preco">R$ 56,90</span>
                  </div>
                  <p className="mt-2 text-sm text-muted leading-relaxed" data-ab-id="cardapio-trad-1-desc">
                    Molho de tomate especial, calabresa fininha defumada artesanal, cebola fatiada, azeitonas pretas chilenas e orégano.
                  </p>
                </div>
                <a
                  href={`${whatsappBaseUrl}Gostaria%20de%20pedir%20a%20Pizza%20Calabresa%20Artesanal`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-95"
                  data-ab-id="cardapio-trad-1-btn"
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  Pedir no WhatsApp
                </a>
              </div>

              {/* Trad 2 */}
              <div className="rounded-2xl border border-line bg-surface p-6 shadow-sm flex flex-col justify-between" data-ab-id="cardapio-trad-2">
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg font-bold text-ink" data-ab-id="cardapio-trad-2-nome">Margherita da Casa</h3>
                    <span className="font-display text-lg font-bold text-brand" data-ab-id="cardapio-trad-2-preco">R$ 54,90</span>
                  </div>
                  <p className="mt-2 text-sm text-muted leading-relaxed" data-ab-id="cardapio-trad-2-desc">
                    Molho pelati San Marzano, mozzarella abundante, rodelas de tomate fresco, queijo parmesão e folhas perfumadas de manjericão.
                  </p>
                </div>
                <a
                  href={`${whatsappBaseUrl}Gostaria%20de%20pedir%20a%20Pizza%20Margherita%20da%20Casa`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-95"
                  data-ab-id="cardapio-trad-2-btn"
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  Pedir no WhatsApp
                </a>
              </div>

              {/* Trad 3 */}
              <div className="rounded-2xl border border-line bg-surface p-6 shadow-sm flex flex-col justify-between" data-ab-id="cardapio-trad-3">
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg font-bold text-ink" data-ab-id="cardapio-trad-3-nome">Frango Desfiado com Catupiry</h3>
                    <span className="font-display text-lg font-bold text-brand" data-ab-id="cardapio-trad-3-preco">R$ 59,90</span>
                  </div>
                  <p className="mt-2 text-sm text-muted leading-relaxed" data-ab-id="cardapio-trad-3-desc">
                    Peito de frango cozido e desfiado temperado com ervas finas, coberto com o autêntico requeijão Catupiry cremoso.
                  </p>
                </div>
                <a
                  href={`${whatsappBaseUrl}Gostaria%20de%20pedir%20a%20Pizza%20Frango%20com%20Catupiry`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-95"
                  data-ab-id="cardapio-trad-3-btn"
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  Pedir no WhatsApp
                </a>
              </div>

              {/* Trad 4 */}
              <div className="rounded-2xl border border-line bg-surface p-6 shadow-sm flex flex-col justify-between" data-ab-id="cardapio-trad-4">
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg font-bold text-ink" data-ab-id="cardapio-trad-4-nome">Portuguesa Especial</h3>
                    <span className="font-display text-lg font-bold text-brand" data-ab-id="cardapio-trad-4-preco">R$ 59,90</span>
                  </div>
                  <p className="mt-2 text-sm text-muted leading-relaxed" data-ab-id="cardapio-trad-4-desc">
                    Presunto nobre magro, mozzarella derretida, ovos cozidos picados, rodelas de cebola, ervilhas frescas e azeitonas pretas.
                  </p>
                </div>
                <a
                  href={`${whatsappBaseUrl}Gostaria%20de%20pedir%20a%20Pizza%20Portuguesa%20Especial`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-95"
                  data-ab-id="cardapio-trad-4-btn"
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  Pedir no WhatsApp
                </a>
              </div>

              {/* Trad 5 */}
              <div className="rounded-2xl border border-line bg-surface p-6 shadow-sm flex flex-col justify-between" data-ab-id="cardapio-trad-5">
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg font-bold text-ink" data-ab-id="cardapio-trad-5-nome">Quatro Queijos Tradicional</h3>
                    <span className="font-display text-lg font-bold text-brand" data-ab-id="cardapio-trad-5-preco">R$ 62,90</span>
                  </div>
                  <p className="mt-2 text-sm text-muted leading-relaxed" data-ab-id="cardapio-trad-5-desc">
                    Molho de tomate pelati, mozzarella, provolone aromático, queijo parmesão e Catupiry legítimo.
                  </p>
                </div>
                <a
                  href={`${whatsappBaseUrl}Gostaria%20de%20pedir%20a%20Pizza%20Quatro%20Queijos`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-95"
                  data-ab-id="cardapio-trad-5-btn"
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  Pedir no WhatsApp
                </a>
              </div>

              {/* Trad 6 */}
              <div className="rounded-2xl border border-line bg-surface p-6 shadow-sm flex flex-col justify-between" data-ab-id="cardapio-trad-6">
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg font-bold text-ink" data-ab-id="cardapio-trad-6-nome">Mussarela Clássica</h3>
                    <span className="font-display text-lg font-bold text-brand" data-ab-id="cardapio-trad-6-preco">R$ 49,90</span>
                  </div>
                  <p className="mt-2 text-sm text-muted leading-relaxed" data-ab-id="cardapio-trad-6-desc">
                    Massa crocante, generosa camada de mozzarella selecionada de alta cremosidade, fatias de tomate e orégano.
                  </p>
                </div>
                <a
                  href={`${whatsappBaseUrl}Gostaria%20de%20pedir%20a%20Pizza%20Mussarela%20Cl%C3%A1ssica`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-95"
                  data-ab-id="cardapio-trad-6-btn"
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  Pedir no WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Seção 4: Pizzas Doces (Patisserie) */}
      {(categoriaAtiva === 'todos' || categoriaAtiva === 'doces') && (
        <section className="py-12 bg-surface" data-ab-id="cardapio-doces-secao">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="border-b border-line pb-4" data-ab-id="cardapio-doces-header">
              <span className="text-xs font-bold uppercase tracking-wider text-pink-700" data-ab-id="cardapio-doces-badge">Patisserie Francesa</span>
              <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl" data-ab-id="cardapio-doces-titulo">
                Pizzas Doces &amp; Sobremesas
              </h2>
              <p className="text-sm text-muted mt-1" data-ab-id="cardapio-doces-sub">Finalize seu jantar com a doçura e a sofisticação de Paris</p>
            </div>

            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" data-ab-id="cardapio-doces-grade">
              {/* Doce 1 */}
              <div className="rounded-2xl border border-line bg-white p-6 shadow-sm flex flex-col justify-between" data-ab-id="cardapio-doce-1">
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg font-bold text-ink" data-ab-id="cardapio-doce-1-nome">Nutella com Morangos Frescos</h3>
                    <span className="font-display text-lg font-bold text-brand" data-ab-id="cardapio-doce-1-preco">R$ 52,90</span>
                  </div>
                  <p className="mt-2 text-sm text-muted leading-relaxed" data-ab-id="cardapio-doce-1-desc">
                    Generosa camada do autêntico creme de avelã Nutella, morangos frescos fatiados e lascas de amêndoas douradas tostadas.
                  </p>
                </div>
                <a
                  href={`${whatsappBaseUrl}Gostaria%20de%20pedir%20a%20Pizza%20Doce%20de%20Nutella%20com%20Morangos`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-95"
                  data-ab-id="cardapio-doce-1-btn"
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  Pedir no WhatsApp
                </a>
              </div>

              {/* Doce 2 */}
              <div className="rounded-2xl border border-line bg-white p-6 shadow-sm flex flex-col justify-between" data-ab-id="cardapio-doce-2">
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg font-bold text-ink" data-ab-id="cardapio-doce-2-nome">Romeu e Julieta Bistrô</h3>
                    <span className="font-display text-lg font-bold text-brand" data-ab-id="cardapio-doce-2-preco">R$ 46,90</span>
                  </div>
                  <p className="mt-2 text-sm text-muted leading-relaxed" data-ab-id="cardapio-doce-2-desc">
                    Massa leve crocante com queijo minas padrão artesanal derretido e goiabada cascão cremosa de corte em equilíbrio perfeito.
                  </p>
                </div>
                <a
                  href={`${whatsappBaseUrl}Gostaria%20de%20pedir%20a%20Pizza%20Romeu%20e%20Julieta`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-95"
                  data-ab-id="cardapio-doce-2-btn"
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  Pedir no WhatsApp
                </a>
              </div>

              {/* Doce 3 */}
              <div className="rounded-2xl border border-line bg-white p-6 shadow-sm flex flex-col justify-between" data-ab-id="cardapio-doce-3">
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg font-bold text-ink" data-ab-id="cardapio-doce-3-nome">Chocolate Branco com Frutas Vermelhas</h3>
                    <span className="font-display text-lg font-bold text-brand" data-ab-id="cardapio-doce-3-preco">R$ 54,90</span>
                  </div>
                  <p className="mt-2 text-sm text-muted leading-relaxed" data-ab-id="cardapio-doce-3-desc">
                    Ganache de chocolate branco nobre aveludado coberto com calda artesanal de amoras, mirtilos e framboesas.
                  </p>
                </div>
                <a
                  href={`${whatsappBaseUrl}Gostaria%20de%20pedir%20a%20Pizza%20Chocolate%20Branco%20com%20Frutas%20Vermelhas`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-95"
                  data-ab-id="cardapio-doce-3-btn"
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  Pedir no WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Seção 5: Bordas Recheadas e Adicionais */}
      {(categoriaAtiva === 'todos' || categoriaAtiva === 'bordas') && (
        <section className="py-12 bg-white" data-ab-id="cardapio-bordas-secao">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="border-b border-line pb-4" data-ab-id="cardapio-bordas-header">
              <span className="text-xs font-bold uppercase tracking-wider text-brand" data-ab-id="cardapio-bordas-badge">Personalização</span>
              <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl" data-ab-id="cardapio-bordas-titulo">
                Bordas Recheadas &amp; Adicionais
              </h2>
              <p className="text-sm text-muted mt-1" data-ab-id="cardapio-bordas-sub">Dê um toque ainda mais especial à sua pizza favorita</p>
            </div>

            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4" data-ab-id="cardapio-bordas-grade">
              <div className="rounded-xl border border-line bg-surface p-4" data-ab-id="cardapio-borda-1">
                <span className="text-xs font-bold text-accent uppercase">Borda</span>
                <h4 className="font-display text-base font-bold text-ink mt-1">Catupiry Original</h4>
                <p className="text-xs text-muted mt-1">O verdadeiro requeijão cremoso na borda inteira.</p>
                <p className="font-display font-bold text-brand mt-2">+ R$ 12,00</p>
              </div>

              <div className="rounded-xl border border-line bg-surface p-4" data-ab-id="cardapio-borda-2">
                <span className="text-xs font-bold text-accent uppercase">Borda</span>
                <h4 className="font-display text-base font-bold text-ink mt-1">Cheddar Inglês</h4>
                <p className="text-xs text-muted mt-1">Cheddar cremoso especial bem quentinho.</p>
                <p className="font-display font-bold text-brand mt-2">+ R$ 12,00</p>
              </div>

              <div className="rounded-xl border border-line bg-surface p-4" data-ab-id="cardapio-borda-3">
                <span className="text-xs font-bold text-accent uppercase">Borda</span>
                <h4 className="font-display text-base font-bold text-ink mt-1">Nutella Vulcão</h4>
                <p className="text-xs text-muted mt-1">Borda recheada doce para comer até a última fatia.</p>
                <p className="font-display font-bold text-brand mt-2">+ R$ 15,00</p>
              </div>

              <div className="rounded-xl border border-line bg-surface p-4" data-ab-id="cardapio-borda-4">
                <span className="text-xs font-bold text-accent uppercase">Borda</span>
                <h4 className="font-display text-base font-bold text-ink mt-1">Pãozinho de Alho</h4>
                <p className="text-xs text-muted mt-1">Gomos de borda com manteiga de alho e ervas finas.</p>
                <p className="font-display font-bold text-brand mt-2">+ R$ 14,00</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Banner de Fechamento de Pedido via WhatsApp */}
      <section className="bg-gradient-to-br from-brand to-brand/90 py-16 text-brand-contrast sm:py-20" data-ab-id="cardapio-banner-cta">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex size-14 items-center justify-center rounded-2xl bg-white/10 text-amber-300 mb-6" data-ab-id="cardapio-cta-icone">
            <MessageCircle className="size-7" aria-hidden="true" />
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl" data-ab-id="cardapio-cta-titulo">
            Pronto para Saborear a Melhor Pizza da Sua Noite?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-brand-contrast/90 sm:text-lg leading-relaxed" data-ab-id="cardapio-cta-desc">
            Nosso forno já está na temperatura ideal. Envie sua mensagem no WhatsApp com os sabores escolhidos, seu endereço e nossa equipe confirma seu pedido em instantes.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4" data-ab-id="cardapio-cta-botoes">
            <a
              href="https://wa.me/?text=Ol%C3%A1%2C%20gostaria%20de%20fazer%20um%20pedido%20na%20Pizza%20Paris"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-8 py-4 font-bold text-white shadow-lift transition hover:opacity-95 text-lg"
              data-ab-id="cardapio-cta-btn-whats"
            >
              <MessageCircle className="size-6" aria-hidden="true" />
              Fazer Pedido pelo WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

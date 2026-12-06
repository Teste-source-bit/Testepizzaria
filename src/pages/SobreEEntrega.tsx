import { Clock, MapPin, MessageCircle, ShieldCheck, Sparkles, Truck, Flame, Heart, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function SobreEEntrega() {
  return (
    <div className="bg-surface min-h-screen text-ink" data-ab-id="sobre-page">
      {/* Hero da Página */}
      <section className="bg-brand py-16 text-brand-contrast sm:py-20" data-ab-id="sobre-hero">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-amber-300 backdrop-blur-sm" data-ab-id="sobre-hero-tag">
            <Sparkles className="size-3.5" aria-hidden="true" />
            Tradição &bull; Qualidade &bull; Agilidade
          </span>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl" data-ab-id="sobre-hero-titulo">
            Nossa História &amp; Entrega Rápida
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-brand-contrast/90 sm:text-lg leading-relaxed" data-ab-id="sobre-hero-subtitulo">
            Conheça o amor pela gastronomia que dá vida à Pizza Paris e saiba como levamos sua pizza fumegante e crocante até a porta da sua casa.
          </p>
        </div>
      </section>

      {/* Seção 1: História da Pizza Paris com Foto do Forno */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white" data-ab-id="sobre-historia-secao">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 items-center lg:grid-cols-2">
            <div data-ab-id="sobre-historia-texto">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-accent" data-ab-id="sobre-historia-badge">
                <Flame className="size-4" aria-hidden="true" />
                Alma de Bistrô Parisiense
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl" data-ab-id="sobre-historia-titulo">
                A Paixão Pelo Forno Artesanal e a Fermentação Perfeita
              </h2>
              <div className="mt-6 space-y-4 text-base text-muted leading-relaxed" data-ab-id="sobre-historia-paragrafos">
                <p data-ab-id="sobre-historia-p1">
                  A <strong>Pizza Paris</strong> nasceu do encanto pelas vielas gastronômicas de Paris e da obsessão pela autêntica técnica de pizza napolitana em alta temperatura. Unimos a elegância e sofisticação dos bistrôs com a generosidade de recheios que o brasileiro adora.
                </p>
                <p data-ab-id="sobre-historia-p2">
                  Nosso segredo começa na massa: utilizamos farinha especial importada com hidratação equilibrada e <strong>fermentação lenta natural de 48 horas</strong>. Esse processo garante uma pizza incrivelmente leve, de digestão fácil, com bordas altas, aeradas e crocantes por fora.
                </p>
                <p data-ab-id="sobre-historia-p3">
                  Cada molho é produzido artesanalmente com tomates italianos doces, azeite extra virgem e folhas frescas de manjericão colhidas no dia.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4 border-t border-line pt-6" data-ab-id="sobre-historia-destaques">
                <div>
                  <p className="font-display text-3xl font-bold text-brand" data-ab-id="sobre-destaque-1-num">48h</p>
                  <p className="text-xs text-muted font-medium mt-1">Fermentação natural lenta</p>
                </div>
                <div>
                  <p className="font-display text-3xl font-bold text-brand" data-ab-id="sobre-destaque-2-num">400°C</p>
                  <p className="text-xs text-muted font-medium mt-1">Forno de pedra em alta temperatura</p>
                </div>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-3xl bg-brand/10 aspect-[4/3] shadow-soft" data-ab-id="sobre-historia-img-wrap">
              <img
                src="https://images.unsplash.com/photo-1622880833523-7cf1c0bd4296?ixid=M3wxMTUyNDI3fDB8MXxzZWFyY2h8NHx8YXJ0aXNhbiUyMHBpenphJTIwZnJlc2hseSUyMGJha2VkfGVufDF8MHx8fDE3OTY1NzUxMDZ8MA&ixlib=rb-4.1.0&w=800&q=80&auto=format&fit=crop"
                alt="Pizza artesanal assando no forno a lenha incandescente com queijo derretido e bordas douradas"
                width={800}
                height={533}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                data-ab-id="sobre-historia-foto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Seção 2: Raio de Entrega e Bairros */}
      <section className="py-16 sm:py-20 lg:py-24 bg-surface" data-ab-id="sobre-entrega-secao">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto" data-ab-id="sobre-entrega-cabecalho">
            <span className="inline-flex items-center gap-2 rounded-full bg-brand/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand" data-ab-id="sobre-entrega-badge">
              <Truck className="size-4" aria-hidden="true" />
              Delivery Expresso Especial
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl" data-ab-id="sobre-entrega-titulo">
              Sua Pizza Quentinha e Crocante Chegando Rápido
            </h2>
            <p className="mt-4 text-base text-muted leading-relaxed" data-ab-id="sobre-entrega-sub">
              Utilizamos embalagens térmicas estruturadas com saída de vapor que preservam a crocância da massa e a temperatura ideal até a sua mesa.
            </p>
          </div>

          {/* Cartões de Bairros e Prazos */}
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" data-ab-id="sobre-bairros-grade">
            {/* Região 1 */}
            <div className="rounded-2xl border border-line bg-white p-6 shadow-sm" data-ab-id="sobre-regiao-1">
              <div className="flex items-center justify-between border-b border-line pb-3">
                <div className="flex items-center gap-2 text-brand font-semibold">
                  <MapPin className="size-5" aria-hidden="true" />
                  <span>Zona Central e Bairros Vizinhos</span>
                </div>
                <span className="rounded-md bg-emerald-50 px-2 py-1 text-xs font-bold text-emerald-700">Rápido</span>
              </div>
              <p className="mt-3 text-sm text-muted">
                Atendimento priorizado com motoboys exclusivos do bistrô.
              </p>
              <div className="mt-4 flex items-center justify-between text-sm">
                <span className="text-muted">Tempo médio:</span>
                <span className="font-bold text-ink">30 a 40 minutos</span>
              </div>
              <div className="mt-2 flex items-center justify-between text-sm">
                <span className="text-muted">Taxa de entrega:</span>
                <span className="font-bold text-brand">Consulte no WhatsApp</span>
              </div>
            </div>

            {/* Região 2 */}
            <div className="rounded-2xl border border-line bg-white p-6 shadow-sm" data-ab-id="sobre-regiao-2">
              <div className="flex items-center justify-between border-b border-line pb-3">
                <div className="flex items-center gap-2 text-brand font-semibold">
                  <MapPin className="size-5" aria-hidden="true" />
                  <span>Região Sul e Jardins</span>
                </div>
                <span className="rounded-md bg-amber-50 px-2 py-1 text-xs font-bold text-amber-700">Delivery Seguro</span>
              </div>
              <p className="mt-3 text-sm text-muted">
                Embalagem selada térmica antivapor para preservar o queijo derretido.
              </p>
              <div className="mt-4 flex items-center justify-between text-sm">
                <span className="text-muted">Tempo médio:</span>
                <span className="font-bold text-ink">40 a 50 minutos</span>
              </div>
              <div className="mt-2 flex items-center justify-between text-sm">
                <span className="text-muted">Taxa de entrega:</span>
                <span className="font-bold text-brand">Consulte no WhatsApp</span>
              </div>
            </div>

            {/* Região 3 */}
            <div className="rounded-2xl border border-line bg-white p-6 shadow-sm" data-ab-id="sobre-regiao-3">
              <div className="flex items-center justify-between border-b border-line pb-3">
                <div className="flex items-center gap-2 text-brand font-semibold">
                  <MapPin className="size-5" aria-hidden="true" />
                  <span>Outros Bairros e Retirada no Balcão</span>
                </div>
                <span className="rounded-md bg-blue-50 px-2 py-1 text-xs font-bold text-blue-700">Balcão ou Moto</span>
              </div>
              <p className="mt-3 text-sm text-muted">
                Opção de retirada imediata no forno ou envio via aplicativo parceiro.
              </p>
              <div className="mt-4 flex items-center justify-between text-sm">
                <span className="text-muted">Retirada balcão:</span>
                <span className="font-bold text-emerald-700">Pronta em 20 min</span>
              </div>
              <div className="mt-2 flex items-center justify-between text-sm">
                <span className="text-muted">Taxa balcão:</span>
                <span className="font-bold text-emerald-700">Grátis</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Seção 3: Horários e Canais de Contato */}
      <section className="py-16 sm:py-20 bg-white" data-ab-id="sobre-contato-secao">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Horários */}
            <div className="rounded-3xl border border-line bg-surface p-8" data-ab-id="sobre-horarios-card">
              <div className="inline-flex size-12 items-center justify-center rounded-xl bg-brand/10 text-brand" data-ab-id="sobre-horarios-ico">
                <Clock className="size-6" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-2xl font-bold text-ink" data-ab-id="sobre-horarios-titulo">
                Horários do Nosso Forno
              </h3>
              <p className="mt-2 text-sm text-muted">
                Preparamos as massas pela manhã e acendemos o forno no fim da tarde para servi-lo com a máxima frescura:
              </p>
              <ul className="mt-6 space-y-3 text-sm" data-ab-id="sobre-horarios-lista">
                <li className="flex justify-between border-b border-line pb-2">
                  <span className="font-medium text-ink">Terça a Quinta-feira:</span>
                  <span className="text-muted font-semibold">18h30 às 23h30</span>
                </li>
                <li className="flex justify-between border-b border-line pb-2">
                  <span className="font-medium text-ink">Sexta e Sábado:</span>
                  <span className="text-brand font-bold">18h30 à 00h30</span>
                </li>
                <li className="flex justify-between border-b border-line pb-2">
                  <span className="font-medium text-ink">Domingo:</span>
                  <span className="text-muted font-semibold">18h30 às 23h30</span>
                </li>
                <li className="flex justify-between text-muted">
                  <span>Segunda-feira:</span>
                  <span className="italic">Descanso do forno artesanal</span>
                </li>
              </ul>
            </div>

            {/* Atendimento no WhatsApp */}
            <div className="rounded-3xl border border-accent/40 bg-gradient-to-br from-white to-amber-50/50 p-8 flex flex-col justify-between" data-ab-id="sobre-atendimento-card">
              <div>
                <div className="inline-flex size-12 items-center justify-center rounded-xl bg-accent/20 text-accent" data-ab-id="sobre-whats-ico">
                  <MessageCircle className="size-6" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold text-ink" data-ab-id="sobre-whats-titulo">
                  Atendimento Direto no WhatsApp
                </h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">
                  Sem burocracia de cadastro ou taxas ocultas de aplicativos. Fale direto com nossos atendentes pelo WhatsApp para tirar dúvidas, consultar sabores do dia e enviar seu endereço.
                </p>
                <div className="mt-6 rounded-xl bg-white p-4 border border-line text-sm text-muted space-y-2">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="size-4 text-emerald-600" aria-hidden="true" />
                    <span>Pagamento na entrega: Pix, Cartão de Crédito e Débito</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="size-4 text-emerald-600" aria-hidden="true" />
                    <span>Confirmação imediata do pedido pelo WhatsApp</span>
                  </div>
                </div>
              </div>

              <div className="mt-8" data-ab-id="sobre-whats-acao">
                <a
                  href="https://wa.me/?text=Ol%C3%A1%2C%20gostaria%20de%20tirar%20uma%20d%C3%BAvida%20e%20fazer%20um%20pedido%20na%20Pizza%20Paris"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-base font-bold text-white shadow-lift transition hover:opacity-95"
                  data-ab-id="sobre-whats-btn"
                >
                  <MessageCircle className="size-5" aria-hidden="true" />
                  Chamar no WhatsApp Agora
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chamada Final */}
      <section className="bg-brand py-16 text-brand-contrast sm:py-20" data-ab-id="sobre-cta-final">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl" data-ab-id="sobre-cta-titulo">
            Ficou com Vontade? O Cardápio Está Esperando Por Você
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-brand-contrast/90 sm:text-lg leading-relaxed" data-ab-id="sobre-cta-sub">
            Descubra todos os sabores exclusivos, combos promocionais e bordas recheadas da Pizza Paris.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4" data-ab-id="sobre-cta-botoes">
            <Link
              to="/cardapio"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-8 py-3.5 font-bold text-white shadow-lift transition hover:opacity-95"
              data-ab-id="sobre-cta-ver-cardapio"
            >
              Ver Cardápio Completo
            </Link>
            <a
              href="https://wa.me/?text=Ol%C3%A1%2C%20gostaria%20de%20fazer%20um%20pedido%20na%20Pizza%20Paris"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-8 py-3.5 font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
              data-ab-id="sobre-cta-whats"
            >
              <MessageCircle className="size-5" aria-hidden="true" />
              Pedir no WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

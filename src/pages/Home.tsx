import { Sparkles } from 'lucide-react';
import { site } from '../site';

export default function Home() {
  return (
    <main data-ab-id="home">
      <section
        className="relative isolate overflow-hidden bg-brand text-brand-contrast"
        data-ab-id="home-hero"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-br from-brand via-brand to-accent/50"
        />
        <div
          aria-hidden="true"
          className="absolute -top-32 -right-24 -z-10 size-[28rem] rounded-full bg-accent/30 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-40 -left-24 -z-10 size-[24rem] rounded-full bg-white/10 blur-3xl"
        />
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
          <p
            className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm font-medium ring-1 ring-white/20"
            data-ab-id="home-hero-selo"
          >
            <Sparkles aria-hidden="true" className="size-4" />
            Site em construção
          </p>
          <h1
            className="max-w-3xl font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
            data-ab-id="home-hero-title"
          >
            {site.name}
          </h1>
          <p className="max-w-2xl text-lg opacity-90 sm:text-xl" data-ab-id="home-hero-text">
            Este é o ponto de partida do seu site. A IA vai substituir este conteúdo pelo que você
            descreveu.
          </p>
        </div>
      </section>
    </main>
  );
}

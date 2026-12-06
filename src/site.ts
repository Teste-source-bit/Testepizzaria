/** Dados gerais do site: nome, frase, contato e menu. O menu acompanha as páginas criadas. */
export const site = {
  name: 'Pizza Paris',
  tagline: 'Pizzas artesanais de fermentação natural, ingredientes nobres e a tradição dos melhores bistrôs parisienses.',
  /** Contato do rodapé. Campo vazio não aparece. WhatsApp só com números, com DDD. */
  contact: { whatsapp: '', phone: '', email: '', address: '' },
  // ab:nav
  nav: [{ label: 'Início', path: '/' }, { label: 'Cardápio', path: '/cardapio' }, { label: 'Sobre e Entrega', path: '/sobre-e-entrega' }],
};

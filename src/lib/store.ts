import raw from '../store.json';

export interface StoreItem {
  nome: string;
  preco: string;
  loja: string;
  foto: string;
  link: string;
  destaque: boolean;
}

export interface Store {
  titulo: string;
  intro: string;
  itens: StoreItem[];
}

/**
 * Vitrine de produtos com links de afiliado (src/store.json), preenchida pela
 * ferramenta "Vitrine" do editor. Sem banco: o site é estático e o botão
 * "Comprar" leva à loja parceira.
 */
export const store = raw as unknown as Store;

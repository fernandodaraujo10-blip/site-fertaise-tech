
export interface Product {
  id: string;
  name: string;
  description: string;
  tags: string[];
  pageUrl: string;
  salesPageUrl: string;
  imageUrl: string;
  category: 'Jogos' | 'Teológico' | 'Cliente' | 'Digital' | 'SaaS' | 'Sistema';
}

export type Page = 'home' | 'sobre' | 'solucoes' | 'apps' | 'empresas' | 'contato';

export interface StoreState {
  currentPage: Page;
  searchQuery: string;
}

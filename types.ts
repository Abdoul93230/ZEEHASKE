
export interface Product {
  id: string;
  name: string;
  collection: string;
  price: number;
  materials: string;
  description: string;
  story: string;
  image: string; // Image principale
  images: string[]; // Galerie complète
  details: string[];
  dimensions: string;
  clasp: string;
  status?: 'Pièce Unique' | 'Édition Limitée' | 'Dernier Exemplaire';
}

export interface Collection {
  id: string;
  title: string;
  description: string;
  image: string;
}

export enum Page {
  HOME = 'home',
  COLLECTIONS = 'collections',
  PRODUCT_DETAIL = 'product_detail',
  ABOUT = 'about'
}

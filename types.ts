
export enum ProductType {
  READY_TO_WEAR = 'READY_TO_WEAR',
  ATELIER_BOOT = 'ATELIER_BOOT'
}

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  images: string[]; // Cambiado de 'image' a 'images'
  status: 'available' | 'sold_out';
  type: ProductType;
  story?: string;
  createdAt: number;
}

export interface AppState {
  currentTab: 'ready-to-wear' | 'atelier' | 'b2b' | 'admin';
  products: Product[];
}

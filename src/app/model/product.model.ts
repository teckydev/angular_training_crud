export interface Product {
  id?: any;
  name: string;
  categoryId: number;
  price: number;
  stock: number;
  rating?: number;
  description: string;
  createdAt?: string;
  updatedAt?: string;
  images: string[];
}

import { Category } from '../../category';

export interface Product {
  id: number;
  name: string;
  description: string;
  category: Category;
  brand: string;
  price: number;
  stock: number;
  rating: number;
  imageUrl: string;
  featured: boolean;
  createdAt: string;
  updatedAt: string;
}

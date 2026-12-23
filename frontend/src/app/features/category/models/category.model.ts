export interface Category {
  id: number;
  name: string;
  slug: string;
  description: string;
  imageUrl: string;
  isActive: boolean;
  productCount: number;
  createdAt: string;
  updatedAt: string;
}

export type CreateCategory = Omit<Category, 'id' | 'productCount' | 'createdAt' | 'updatedAt'>;

export type UpdateCategory = Partial<CreateCategory>;

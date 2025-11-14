export interface Product {
  id?: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  categoryId: number;
}

export interface Category {
  id: number;
  name: string;
}

export interface CategoryCreate {
  name: string;
}

export interface CategoryUpdate {
  id: number;
  name: string;
}

export interface TotalProductsResponse {
  totalProducts: number;
}

export interface ProductsByCategoryResponse {
  productsByCategory: Array<{ category: string; count: number }>;
}

export interface TotalStockValueResponse {
  totalStockValue: number;
}

export interface LowStockResponse {
  lowStockProducts: Product[];
}


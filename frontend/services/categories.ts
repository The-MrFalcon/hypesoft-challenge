import { api } from '@/lib/axios';
import { Category, CategoryCreate, CategoryUpdate } from '../types';

export async function getCategories(): Promise<Category[]> {
  const res = await api.get('/categories');
  return res.data.data;
}

export async function createCategory(category: CategoryCreate): Promise<CategoryCreate> {
  const res = await api.post('/categories', category);
  return res.data.data;
}

export async function updateCategory(category: CategoryUpdate): Promise<CategoryUpdate> {
  const res = await api.put(`/categories/${category.id}`, category);
  return res.data.data;
}

export async function deleteCategory(id: string): Promise<void> {
  await api.delete(`/categories/${id}`);
}


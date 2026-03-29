import axios from 'axios';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api/v1',
});

// Types
export interface Product {
  id: number;
  title: string;
  price: number;
  store_name: string;
  store_id?: number;
  description: string;
  image?: string;
  category?: string;
  contact_phone?: string;
  contact_whatsapp?: string;
}

export interface Store {
  id: number;
  name: string;
  description?: string;
  image?: string;
  phone?: string;
  whatsapp?: string;
  address?: string;
}

// Product endpoints
export const getProducts = async (params?: { search?: string; category?: string; store?: number }) => {
  const response = await api.get<Product[]>('/catalog/products/', { params });
  return response.data;
};

export const getProduct = async (id: number) => {
  const response = await api.get<Product>(`/catalog/products/${id}/`);
  return response.data;
};

// Store endpoints
export const getStores = async () => {
  const response = await api.get<Store[]>('/catalog/stores/');
  return response.data;
};

export const getStore = async (id: number) => {
  const response = await api.get<Store>(`/catalog/stores/${id}/`);
  return response.data;
};

// Auth endpoints
export const loginUser = async (username: string, password: string) => {
  const response = await api.post<{ access: string; refresh?: string }>('/token/', { username, password });
  return response.data;
};

export default api;

import { Product, PurchaseHistory } from '@/types';

export const products: Product[] = [
  {
    id: 1,
    name: 'Smartphone Samsung',
    price: 899.99,
    image: '/api/placeholder/300/200',
    description: 'Smartphone com tela AMOLED de 6.1 polegadas'
  },
  {
    id: 2,
    name: 'Notebook Dell',
    price: 1299.99,
    image: '/api/placeholder/300/200',
    description: 'Notebook para trabalho e estudos'
  },
  {
    id: 3,
    name: 'Headphone Sony',
    price: 299.99,
    image: '/api/placeholder/300/200',
    description: 'Headphone com cancelamento de ruído'
  }
];

export const purchaseHistory: PurchaseHistory[] = [
  {
    id: 1,
    products: [products[0]],
    total: 899.99,
    date: '2024-03-15'
  },
  {
    id: 2,
    products: [products[1], products[2]],
    total: 1599.98,
    date: '2024-03-10'
  }
];
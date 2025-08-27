import useSWR from 'swr';
import { useStore } from '@/stores/useStore';
import api from '@/lib/axios';
import { Product, PurchaseHistory } from '@/types';

// Fetcher function para SWR
const fetcher = (url: string) => api.get(url).then(res => res.data);

// Hook para produtos
export const useProducts = () => {
  const { setProducts, setLoading, setError } = useStore();
  
  const { data, error, isLoading, mutate } = useSWR<Product[]>('/products', fetcher, {
    onSuccess: (data) => {
      setProducts(data);
      setError(null);
    },
    onError: (error) => {
      setError(error.message);
    },
    revalidateOnFocus: false,
    refreshInterval: 300000, // 5 minutos
  });

  return {
    products: data || [],
    loading: isLoading,
    error,
    refetch: mutate
  };
};

// Hook para produto específico
export const useProduct = (id: number) => {
  const { data, error, isLoading } = useSWR<Product>(
    id ? `/products/${id}` : null, 
    fetcher
  );

  return {
    product: data,
    loading: isLoading,
    error
  };
};

// Hook para histórico de compras
export const usePurchaseHistory = () => {
  const { isAuthenticated } = useStore();
  
  const { data, error, isLoading } = useSWR<PurchaseHistory[]>(
    isAuthenticated ? '/user/purchases' : null,
    fetcher
  );

  return {
    purchases: data || [],
    loading: isLoading,
    error
  };
};

// Hook para login
export const useAuth = () => {
  const { login, logout, user, isAuthenticated } = useStore();

  const loginUser = async (email: string, password: string) => {
    try {
      const response = await api.post('/auth/login', { email, password });
      const { user, token } = response.data;
      
      localStorage.setItem('token', token);
      login(user);
      
      return { success: true };
    } catch (error: any) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Erro ao fazer login' 
      };
    }
  };

  const logoutUser = () => {
    localStorage.removeItem('token');
    logout();
  };

  return {
    user,
    isAuthenticated,
    login: loginUser,
    logout: logoutUser
  };
};

// Hook para checkout
export const useCheckout = () => {
  const { cart, clearCart } = useStore();

  const processCheckout = async (orderData: any) => {
    try {
      const response = await api.post('/checkout', {
        items: cart,
        ...orderData
      });

      if (response.data.success) {
        clearCart();
      }

      return { success: true, data: response.data };
    } catch (error: any) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Erro no checkout' 
      };
    }
  };

  return { processCheckout };
};
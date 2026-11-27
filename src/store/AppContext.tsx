import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { CartItem, Order, Address } from '@/types';

interface AppContextValue {
  cart: CartItem[];
  orders: Order[];
  addresses: Address[];
  currentAddress: Address | null;
  addToCart: (item: CartItem) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;
  placeOrder: (address: Address | null) => Order;
  addAddress: (addr: Omit<Address, 'id'>) => void;
  removeAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
  setCurrentAddress: (addr: Address | null) => void;
  payOrder: (orderId: string) => void;
  cancelOrder: (orderId: string) => void;
  confirmOrder: (orderId: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const defaultAddresses: Address[] = [
  { id: 'addr-1', name: '张三', phone: '138****8888', detail: '浙江省杭州市余杭区文一西路969号 阿里巴巴西溪园区', isDefault: true },
];

export function AppProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [addresses, setAddresses] = useState<Address[]>(defaultAddresses);
  const [currentAddress, setCurrentAddress] = useState<Address | null>(defaultAddresses[0]);

  const addToCart = useCallback((item: CartItem) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.productId === item.productId);
      if (existing) {
        return prev.map((c) => c.productId === item.productId ? { ...c, quantity: c.quantity + item.quantity } : c);
      }
      return [...prev, item];
    });
  }, []);

  const removeFromCart = useCallback((productId: number) => {
    setCart((prev) => prev.filter((c) => c.productId !== productId));
  }, []);

  const updateQuantity = useCallback((productId: number, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((c) => c.productId !== productId));
    } else {
      setCart((prev) => prev.map((c) => c.productId === productId ? { ...c, quantity } : c));
    }
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const cartCount = cart.reduce((sum, c) => sum + c.quantity, 0);
  const cartTotal = cart.reduce((sum, c) => sum + c.price * c.quantity, 0);

  const placeOrder = useCallback((address: Address | null): Order => {
    const order: Order = {
      id: `order_${Date.now()}`,
      items: [...cart],
      total: cartTotal,
      status: 'pending',
      createdAt: Date.now(),
      address,
    };
    setOrders((prev) => [order, ...prev]);
    setCart([]);
    return order;
  }, [cart, cartTotal]);

  const addAddress = useCallback((addr: Omit<Address, 'id'>) => {
    const newAddr: Address = { ...addr, id: `addr_${Date.now()}` };
    setAddresses((prev) => {
      if (addr.isDefault) {
        return [...prev.map((a) => ({ ...a, isDefault: false })), newAddr];
      }
      return [...prev, newAddr];
    });
  }, []);

  const removeAddress = useCallback((id: string) => {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
  }, []);

  const setDefaultAddress = useCallback((id: string) => {
    setAddresses((prev) => prev.map((a) => ({ ...a, isDefault: a.id === id })));
  }, []);

  const payOrder = useCallback((orderId: string) => {
    setOrders((prev) => prev.map((o) => o.id === orderId ? { ...o, status: 'paid' as const } : o));
  }, []);

  const cancelOrder = useCallback((orderId: string) => {
    setOrders((prev) => prev.map((o) => o.id === orderId ? { ...o, status: 'cancelled' as const } : o));
  }, []);

  const confirmOrder = useCallback((orderId: string) => {
    setOrders((prev) => prev.map((o) => o.id === orderId ? { ...o, status: 'completed' as const } : o));
  }, []);

  return (
    <AppContext.Provider value={{
      cart, orders, addresses, currentAddress,
      addToCart, removeFromCart, updateQuantity, clearCart,
      cartCount, cartTotal,
      placeOrder, addAddress, removeAddress, setDefaultAddress, setCurrentAddress,
      payOrder, cancelOrder, confirmOrder,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}

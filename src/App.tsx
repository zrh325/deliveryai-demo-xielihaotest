import { useState, useCallback } from 'react';
import { AppProvider } from '@/store/AppContext';
import { BottomNav } from '@/components/BottomNav';
import { HomePage } from '@/pages/HomePage';
import { SearchPage } from '@/pages/SearchPage';
import { DetailPage } from '@/pages/DetailPage';
import { CartPage } from '@/pages/CartPage';
import { CheckoutPage } from '@/pages/CheckoutPage';
import { OrdersPage } from '@/pages/OrdersPage';
import { ProfilePage } from '@/pages/ProfilePage';
import { AddressesPage } from '@/pages/AddressesPage';
import type { PageName, Product } from '@/types';

function AppContent() {
  const [page, setPage] = useState<PageName>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const navigate = useCallback((p: PageName) => {
    setPage(p);
    window.scrollTo({ top: 0 });
  }, []);

  const onProductClick = useCallback((product: Product) => {
    setSelectedProduct(product);
    navigate('detail');
  }, [navigate]);

  const showBottomNav = ['home', 'search', 'cart', 'profile'].includes(page);

  return (
    <div className="max-w-md mx-auto bg-gray-50 min-h-screen relative shadow-lg">
      {page === 'home' && <HomePage onNavigate={navigate} onProductClick={onProductClick} />}
      {page === 'search' && <SearchPage onNavigate={navigate} onProductClick={onProductClick} />}
      {page === 'cart' && <CartPage onNavigate={navigate} />}
      {page === 'profile' && <ProfilePage onNavigate={navigate} />}
      {page === 'detail' && selectedProduct && (
        <DetailPage productId={selectedProduct.id} onNavigate={navigate} onProductClick={onProductClick} />
      )}
      {page === 'checkout' && <CheckoutPage onNavigate={navigate} />}
      {page === 'orders' && <OrdersPage onNavigate={navigate} />}
      {page === 'addresses' && <AddressesPage onNavigate={navigate} />}

      {showBottomNav && <BottomNav current={page} onNavigate={(p) => navigate(p as PageName)} />}
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

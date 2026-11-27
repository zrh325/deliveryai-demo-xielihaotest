import { useState, useCallback } from 'react';
import { ChevronLeft, Plus, Minus, Trash2, ShoppingCart } from 'lucide-react';
import { useApp } from '@/store/AppContext';
import type { PageName } from '@/types';

interface Props {
  onNavigate: (page: PageName) => void;
}

export function CartPage({ onNavigate }: Props) {
  const { cart, updateQuantity, removeFromCart, cartTotal, cartCount } = useApp();
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set(cart.map((c) => c.productId)));

  const toggleSelect = useCallback((productId: number) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(productId)) next.delete(productId);
      else next.add(productId);
      return next;
    });
  }, []);

  const toggleSelectAll = useCallback(() => {
    setSelectedIds((prev) => {
      if (prev.size === cart.length) return new Set();
      return new Set(cart.map((c) => c.productId));
    });
  }, [cart]);

  const selectedItems = cart.filter((c) => selectedIds.has(c.productId));
  const selectedTotal = selectedItems.reduce((sum, c) => sum + c.price * c.quantity, 0);
  const allSelected = selectedIds.size === cart.length && cart.length > 0;

  return (
    <div className="pb-28 min-h-screen bg-gray-50">
      <div className="sticky top-0 z-40 bg-white px-3 py-3 flex items-center justify-between border-b border-gray-100">
        <button onClick={() => onNavigate('home')}>
          <ChevronLeft size={22} className="text-gray-600" />
        </button>
        <span className="text-sm font-semibold text-gray-800">购物车 ({cartCount})</span>
        <span className="w-5" />
      </div>

      {cart.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-gray-400">
          <ShoppingCart size={56} className="mb-4 opacity-20" />
          <p className="text-sm">购物车还是空的</p>
          <button onClick={() => onNavigate('home')} className="mt-4 px-6 py-2 bg-orange-500 text-white rounded-full text-sm">
            去逛逛
          </button>
        </div>
      ) : (
        <>
          <div className="p-3 space-y-2.5">
            {cart.map((item) => {
              const selected = selectedIds.has(item.productId);
              return (
                <div key={item.productId} className="bg-white rounded-xl p-3 flex items-start gap-3">
                  <button
                    onClick={() => toggleSelect(item.productId)}
                    className={`w-5 h-5 rounded-full border-2 mt-1 flex items-center justify-center shrink-0 ${selected ? 'bg-orange-500 border-orange-500' : 'border-gray-300'}`}
                  >
                    {selected && <span className="w-2 h-2 bg-white rounded-full" />}
                  </button>
                  <img src={item.image} alt="" className="w-16 h-16 rounded-lg object-cover shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-800 line-clamp-2">{item.name}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{item.sku}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-red-500 font-bold">¥{item.price.toFixed(1)}</span>
                      <div className="flex items-center gap-2">
                        <button onClick={() => updateQuantity(item.productId, item.quantity - 1)} className="w-7 h-7 border border-gray-300 rounded flex items-center justify-center">
                          <Minus size={12} />
                        </button>
                        <span className="w-8 text-center text-sm">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.productId, item.quantity + 1)} className="w-7 h-7 border border-gray-300 rounded flex items-center justify-center">
                          <Plus size={12} />
                        </button>
                        <button onClick={() => removeFromCart(item.productId)} className="ml-1 text-gray-300">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* 结算栏 */}
          <div className="fixed bottom-14 left-0 right-0 z-30 bg-white border-t border-gray-200 h-14 flex items-center px-3 gap-3">
            <button onClick={toggleSelectAll} className="flex items-center gap-1.5 text-sm text-gray-600">
              <span className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${allSelected ? 'bg-orange-500 border-orange-500' : 'border-gray-300'}`}>
                {allSelected && <span className="w-2 h-2 bg-white rounded-full" />}
              </span>
              全选
            </button>
            <div className="flex-1 text-right">
              <span className="text-sm text-gray-600">合计：</span>
              <span className="text-red-500 font-bold text-lg">¥{selectedTotal.toFixed(1)}</span>
            </div>
            <button
              onClick={() => { if (selectedItems.length > 0) onNavigate('checkout'); }}
              disabled={selectedItems.length === 0}
              className={`h-10 px-6 rounded-full text-white font-semibold text-sm ${selectedItems.length === 0 ? 'bg-gray-300' : 'bg-gradient-to-r from-orange-500 to-red-500'}`}
            >
              结算 ({selectedItems.length})
            </button>
          </div>
        </>
      )}
    </div>
  );
}

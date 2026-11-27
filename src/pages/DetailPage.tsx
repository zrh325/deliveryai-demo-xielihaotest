import { useState, useCallback } from 'react';
import { ChevronLeft, Star, Share2, ShoppingCart, Plus, Minus, Heart } from 'lucide-react';
import { getProductById, products } from '@/data/products';
import { useApp } from '@/store/AppContext';
import { ProductCard } from '@/components/ProductCard';
import type { PageName, Product } from '@/types';

interface Props {
  productId: number;
  onNavigate: (page: PageName) => void;
  onProductClick: (product: Product) => void;
}

export function DetailPage({ productId, onNavigate, onProductClick }: Props) {
  const product = getProductById(productId);
  const { addToCart, cartCount } = useApp();
  const [quantity, setQuantity] = useState(1);
  const [showSkuPicker, setShowSkuPicker] = useState(false);
  const [action, setAction] = useState<'cart' | 'buy'>('cart');
  const [isFav, setIsFav] = useState(false);

  const handleAction = useCallback((act: 'cart' | 'buy') => {
    setAction(act);
    setShowSkuPicker(true);
  }, []);

  const handleConfirm = useCallback(() => {
    if (!product) return;
    if (action === 'cart') {
      addToCart({ productId: product.id, name: product.name, price: product.price, image: product.image, quantity, sku: '默认' });
      setShowSkuPicker(false);
    } else {
      addToCart({ productId: product.id, name: product.name, price: product.price, image: product.image, quantity, sku: '默认' });
      setShowSkuPicker(false);
      onNavigate('checkout');
    }
  }, [product, action, quantity, addToCart, onNavigate]);

  if (!product) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <span className="text-gray-400">商品不存在</span>
      </div>
    );
  }

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="pb-20 min-h-screen bg-gray-50">
      {/* 顶部导航 */}
      <div className="sticky top-0 z-40 bg-white px-3 py-2.5 flex items-center justify-between border-b border-gray-100">
        <button onClick={() => onNavigate('home')}>
          <ChevronLeft size={22} className="text-gray-600" />
        </button>
        <span className="text-sm text-gray-600 font-medium">商品详情</span>
        <button onClick={() => setIsFav(!isFav)}>
          <Heart size={20} className={isFav ? 'fill-red-500 text-red-500' : 'text-gray-400'} />
        </button>
      </div>

      {/* 商品图片 */}
      <div className="bg-white">
        <img src={product.image} alt={product.name} className="w-full aspect-square object-cover" />
      </div>

      {/* 价格信息 */}
      <div className="bg-white px-4 py-3">
        <div className="flex items-baseline gap-2">
          <span className="text-red-500 font-bold text-3xl">¥{product.price.toFixed(1)}</span>
          {product.originalPrice && (
            <span className="text-gray-400 text-sm line-through">¥{product.originalPrice.toFixed(1)}</span>
          )}
        </div>
        <div className="flex items-center gap-2 mt-1">
          {product.tags.map((tag, i) => (
            <span key={i} className="bg-red-50 text-red-500 text-[10px] px-1.5 py-0.5 rounded">{tag}</span>
          ))}
        </div>
        <h1 className="text-base font-medium text-gray-800 mt-2 leading-relaxed">{product.name}</h1>
        <div className="flex items-center justify-between mt-2 text-xs text-gray-400">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1"><Star size={12} className="fill-yellow-400 text-yellow-400" />{product.rating.toFixed(1)}</span>
            <span>已售{product.sales > 9999 ? `${(product.sales / 10000).toFixed(1)}万` : product.sales}件</span>
            <span>库存{product.stock}件</span>
          </div>
          <Share2 size={16} />
        </div>
      </div>

      {/* 规格选择 */}
      <div className="bg-white mt-2 px-4 py-3 flex items-center justify-between" onClick={() => setShowSkuPicker(true)}>
        <span className="text-sm text-gray-600">选择规格</span>
        <span className="text-sm text-gray-400">默认 &gt;</span>
      </div>

      {/* 商品描述 */}
      <div className="bg-white mt-2 px-4 py-3">
        <h3 className="text-sm font-semibold text-gray-800 mb-2">商品详情</h3>
        <p className="text-sm text-gray-600 leading-relaxed">{product.description}</p>
        <div className="mt-3 rounded-lg overflow-hidden">
          <img src={product.image} alt="" className="w-full" loading="lazy" />
        </div>
      </div>

      {/* 相关推荐 */}
      <div className="mt-2">
        <div className="px-4 py-3">
          <span className="text-sm font-semibold text-gray-800">相关推荐</span>
        </div>
        <div className="px-3 grid grid-cols-2 gap-2.5">
          {related.map((p) => (
            <ProductCard key={p.id} product={p} onClick={() => onProductClick(p)} />
          ))}
        </div>
      </div>

      {/* 底部操作栏 */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-200 flex items-center h-14 px-3 gap-2">
        <button onClick={() => onNavigate('cart')} className="flex flex-col items-center text-gray-500 text-[10px] relative">
          <ShoppingCart size={22} />
          购物车
          {cartCount > 0 && <span className="absolute -top-1 right-1 bg-red-500 text-white text-[10px] min-w-4 h-4 px-1 rounded-full flex items-center justify-center">{cartCount}</span>}
        </button>
        <div className="flex-1 flex gap-2">
          <button
            onClick={() => handleAction('cart')}
            className="flex-1 h-10 bg-gradient-to-r from-orange-400 to-orange-500 text-white rounded-full font-semibold text-sm active:scale-95 transition-transform"
          >
            加入购物车
          </button>
          <button
            onClick={() => handleAction('buy')}
            className="flex-1 h-10 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-full font-semibold text-sm active:scale-95 transition-transform"
          >
            立即购买
          </button>
        </div>
      </div>

      {/* SKU 选择弹窗 */}
      {showSkuPicker && (
        <div className="fixed inset-0 z-50 flex items-end" onClick={() => setShowSkuPicker(false)}>
          <div className="absolute inset-0 bg-black/40" />
          <div className="relative bg-white w-full rounded-t-2xl p-4 animate-slide-up" onClick={(e) => e.stopPropagation()}>
            <div className="flex gap-3 mb-4">
              <img src={product.image} alt="" className="w-20 h-20 rounded-lg object-cover" />
              <div className="flex flex-col justify-end">
                <span className="text-red-500 font-bold text-2xl">¥{product.price.toFixed(1)}</span>
                <span className="text-xs text-gray-400 mt-1">库存{product.stock}件</span>
              </div>
            </div>
            <p className="text-sm text-gray-700 mb-2">规格</p>
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="px-3 py-1.5 bg-orange-50 text-orange-500 border border-orange-300 rounded-lg text-sm">默认</span>
            </div>
            <p className="text-sm text-gray-700 mb-2">数量</p>
            <div className="flex items-center gap-3 mb-6">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-8 h-8 border border-gray-300 rounded flex items-center justify-center">
                <Minus size={14} />
              </button>
              <span className="w-10 text-center text-sm">{quantity}</span>
              <button onClick={() => setQuantity(Math.min(product.stock, quantity + 1))} className="w-8 h-8 border border-gray-300 rounded flex items-center justify-center">
                <Plus size={14} />
              </button>
            </div>
            <button
              onClick={handleConfirm}
              className={`w-full h-11 ${action === 'buy' ? 'bg-gradient-to-r from-red-500 to-red-600' : 'bg-gradient-to-r from-orange-400 to-orange-500'} text-white rounded-full font-semibold text-sm`}
            >
              {action === 'buy' ? '立即购买' : '加入购物车'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

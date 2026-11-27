import { useState, useEffect, useCallback } from 'react';
import { Search, ChevronRight } from 'lucide-react';
import { categories, banners, products } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';
import { useApp } from '@/store/AppContext';
import type { PageName, Product } from '@/types';

interface Props {
  onNavigate: (page: PageName) => void;
  onProductClick: (product: Product) => void;
}

export function HomePage({ onNavigate, onProductClick }: Props) {
  const [bannerIdx, setBannerIdx] = useState(0);
  const [selectedCat, setSelectedCat] = useState('all');
  const { addToCart } = useApp();

  useEffect(() => {
    const timer = setInterval(() => {
      setBannerIdx((prev) => (prev + 1) % banners.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const filtered = selectedCat === 'all' ? products.slice(0, 20) : products.filter((p) => p.category === selectedCat).slice(0, 20);

  const handleQuickAdd = useCallback((e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    addToCart({ productId: product.id, name: product.name, price: product.price, image: product.image, quantity: 1, sku: '默认' });
  }, [addToCart]);

  return (
    <div className="pb-14">
      {/* 顶部搜索栏 */}
      <div className="sticky top-0 z-40 bg-gradient-to-r from-orange-500 to-red-500 px-3 py-2.5 flex items-center gap-2">
        <div className="flex-1 bg-white rounded-full flex items-center px-3 py-1.5" onClick={() => onNavigate('search')}>
          <Search size={16} className="text-gray-400" />
          <span className="text-sm text-gray-400 ml-2">搜索商品</span>
        </div>
      </div>

      {/* 轮播图 */}
      <div className="px-3 pt-3">
        <div className="relative rounded-2xl overflow-hidden h-36 bg-gray-200">
          {banners.map((banner, i) => (
            <div
              key={banner.id}
              className={`absolute inset-0 transition-opacity duration-500 ${i === bannerIdx ? 'opacity-100' : 'opacity-0'}`}
            >
              <img src={banner.image} alt={banner.title} className="w-full h-full object-cover" />
              <div className={`absolute inset-0 bg-gradient-to-tr ${banner.color} opacity-60`} />
              <div className="absolute bottom-4 left-4 text-white font-bold text-lg drop-shadow-lg">{banner.title}</div>
            </div>
          ))}
          <div className="absolute bottom-2 right-3 flex gap-1">
            {banners.map((_, i) => (
              <span key={i} className={`w-1.5 h-1.5 rounded-full transition-all ${i === bannerIdx ? 'bg-white w-4' : 'bg-white/50'}`} />
            ))}
          </div>
        </div>
      </div>

      {/* 分类入口 */}
      <div className="px-3 pt-4 grid grid-cols-5 gap-3">
        {categories.slice(0, 10).map((cat) => (
          <button
            key={cat.id}
            onClick={() => { setSelectedCat(cat.id); }}
            className={`flex flex-col items-center gap-1 p-1 rounded-xl transition-colors ${selectedCat === cat.id ? 'bg-orange-50' : ''}`}
          >
            <span className="text-2xl">{cat.icon}</span>
            <span className={`text-xs ${selectedCat === cat.id ? 'text-orange-500 font-semibold' : 'text-gray-600'}`}>{cat.name}</span>
          </button>
        ))}
      </div>

      {/* 活动横幅 */}
      <div className="px-3 pt-4">
        <div className="flex gap-2">
          <div className="flex-1 bg-gradient-to-r from-red-400 to-pink-400 rounded-xl p-3 text-white">
            <p className="text-sm font-bold">限时秒杀</p>
            <p className="text-xs opacity-90 mt-0.5">每天10点开抢</p>
          </div>
          <div className="flex-1 bg-gradient-to-r from-purple-400 to-indigo-400 rounded-xl p-3 text-white">
            <p className="text-sm font-bold">品牌折扣</p>
            <p className="text-xs opacity-90 mt-0.5">大牌低至3折</p>
          </div>
        </div>
      </div>

      {/* 猜你喜欢标题 */}
      <div className="px-3 pt-5 pb-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-1 h-4 bg-orange-500 rounded-full" />
          <span className="font-bold text-gray-800 text-base">猜你喜欢</span>
        </div>
        <button onClick={() => onNavigate('search')} className="text-xs text-gray-400 flex items-center">
          查看更多 <ChevronRight size={14} />
        </button>
      </div>

      {/* 商品瀑布流 */}
      <div className="px-3 grid grid-cols-2 gap-2.5">
        {filtered.map((product) => (
          <div key={product.id} className="relative">
            <ProductCard product={product} onClick={() => onProductClick(product)} />
            <button
              onClick={(e) => handleQuickAdd(e, product)}
              className="absolute bottom-14 right-2 w-7 h-7 bg-orange-500 text-white rounded-full flex items-center justify-center shadow-md active:scale-90 transition-transform"
            >
              +
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

import { useState, useMemo, useCallback } from 'react';
import { ChevronLeft, Search, X } from 'lucide-react';
import { searchProducts, hotSearchKeywords, categories } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';
import type { PageName, Product } from '@/types';

interface Props {
  onNavigate: (page: PageName) => void;
  onProductClick: (product: Product) => void;
}

type SortBy = 'default' | 'price-asc' | 'price-desc' | 'sales';

export function SearchPage({ onNavigate, onProductClick }: Props) {
  const [keyword, setKeyword] = useState('');
  const [submitted, setSubmitted] = useState('');
  const [category, setCategory] = useState('all');
  const [sortBy, setSortBy] = useState<SortBy>('default');
  const [showFilter, setShowFilter] = useState(false);
  const [history, setHistory] = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem('searchHistory') || '[]'); } catch { return []; }
  });

  const results = useMemo(() => {
    if (!submitted && category === 'all') return [];
    return searchProducts(submitted, category, sortBy);
  }, [submitted, category, sortBy]);

  const handleSearch = useCallback((kw: string) => {
    setKeyword(kw);
    setSubmitted(kw);
    if (kw.trim()) {
      setHistory((prev) => {
        const next = [kw, ...prev.filter((h) => h !== kw)].slice(0, 10);
        localStorage.setItem('searchHistory', JSON.stringify(next));
        return next;
      });
    }
  }, []);

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('searchHistory');
  };

  const sortOptions: { key: SortBy; label: string }[] = [
    { key: 'default', label: '综合' },
    { key: 'sales', label: '销量' },
    { key: 'price-asc', label: '价格升' },
    { key: 'price-desc', label: '价格降' },
  ];

  const hasSearched = submitted || category !== 'all';

  return (
    <div className="pb-14 min-h-screen bg-gray-50">
      {/* 搜索头 */}
      <div className="sticky top-0 z-40 bg-white px-3 py-2.5 flex items-center gap-2 border-b border-gray-100">
        <button onClick={() => onNavigate('home')}>
          <ChevronLeft size={22} className="text-gray-600" />
        </button>
        <div className="flex-1 bg-gray-100 rounded-full flex items-center px-3 py-2">
          <Search size={16} className="text-gray-400" />
          <input
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch(keyword)}
            placeholder="搜索商品"
            className="flex-1 bg-transparent text-sm ml-2 outline-none"
            autoFocus
          />
          {keyword && (
            <button onClick={() => { setKeyword(''); setSubmitted(''); }}>
              <X size={16} className="text-gray-400" />
            </button>
          )}
        </div>
        <button onClick={() => handleSearch(keyword)} className="text-orange-500 font-semibold text-sm">搜索</button>
      </div>

      {!hasSearched ? (
        <div className="p-4">
          {/* 搜索历史 */}
          {history.length > 0 && (
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold text-gray-700">搜索历史</span>
                <button onClick={clearHistory}>
                  <X size={16} className="text-gray-400" />
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {history.map((h, i) => (
                  <button key={i} onClick={() => handleSearch(h)} className="px-3 py-1.5 bg-gray-100 rounded-full text-sm text-gray-600">
                    {h}
                  </button>
                ))}
              </div>
            </div>
          )}
          {/* 热门搜索 */}
          <div>
            <span className="text-sm font-semibold text-gray-700 mb-3 block">热门搜索</span>
            <div className="flex flex-wrap gap-2">
              {hotSearchKeywords.map((kw, i) => (
                <button key={i} onClick={() => handleSearch(kw)} className={`px-3 py-1.5 rounded-full text-sm ${i < 3 ? 'bg-red-50 text-red-500' : 'bg-gray-100 text-gray-600'}`}>
                  {kw}
                </button>
              ))}
            </div>
          </div>
          {/* 分类入口 */}
          <div className="mt-6">
            <span className="text-sm font-semibold text-gray-700 mb-3 block">分类浏览</span>
            <div className="grid grid-cols-4 gap-3">
              {categories.slice(1).map((cat) => (
                <button key={cat.id} onClick={() => { setCategory(cat.id); setSubmitted(''); }} className="flex flex-col items-center gap-1 p-2 bg-white rounded-xl">
                  <span className="text-2xl">{cat.icon}</span>
                  <span className="text-xs text-gray-600">{cat.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <>
          {/* 筛选栏 */}
          <div className="sticky top-12 z-30 bg-white px-3 py-2 flex items-center gap-1 border-b border-gray-100">
            {sortOptions.map((opt) => (
              <button
                key={opt.key}
                onClick={() => setSortBy(opt.key)}
                className={`flex-1 py-1.5 text-sm rounded-lg ${sortBy === opt.key ? 'text-orange-500 font-semibold' : 'text-gray-600'}`}
              >
                {opt.label}
              </button>
            ))}
            <button
              onClick={() => setShowFilter(!showFilter)}
              className={`px-2 py-1.5 text-sm ${showFilter ? 'text-orange-500' : 'text-gray-600'}`}
            >
              筛选
            </button>
          </div>

          {/* 分类筛选 */}
          {showFilter && (
            <div className="bg-white border-b border-gray-100 px-3 py-3">
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setCategory(cat.id)}
                    className={`px-3 py-1.5 rounded-full text-sm ${category === cat.id ? 'bg-orange-500 text-white' : 'bg-gray-100 text-gray-600'}`}
                  >
                    {cat.icon} {cat.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* 结果数 */}
          <div className="px-3 py-2 text-xs text-gray-400">共找到 {results.length} 件商品</div>

          {/* 结果列表 */}
          {results.length > 0 ? (
            <div className="px-3 grid grid-cols-2 gap-2.5">
              {results.map((product) => (
                <ProductCard key={product.id} product={product} onClick={() => onProductClick(product)} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-gray-400">
              <Search size={48} className="mb-3 opacity-30" />
              <p className="text-sm">没有找到相关商品</p>
            </div>
          )}
        </>
      )}
    </div>
  );
}

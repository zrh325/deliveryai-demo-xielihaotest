import { memo } from 'react';
import { Star } from 'lucide-react';
import type { Product } from '@/types';

function ProductCardBase({ product, onClick }: { product: Product; onClick: () => void }) {
  return (
    <div onClick={onClick} className="bg-white rounded-xl overflow-hidden shadow-sm cursor-pointer active:scale-95 transition-transform">
      <div className="relative aspect-square overflow-hidden bg-gray-100">
        <img src={product.image} alt={product.name} loading="lazy" className="w-full h-full object-cover" />
        {product.tags[0] && (
          <span className="absolute top-1.5 left-1.5 bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded">{product.tags[0]}</span>
        )}
      </div>
      <div className="p-2">
        <p className="text-sm text-gray-800 line-clamp-2 leading-tight min-h-[2.4em]">{product.name}</p>
        <div className="flex items-baseline gap-1 mt-1">
          <span className="text-red-500 font-bold text-lg">¥{product.price.toFixed(1)}</span>
          {product.originalPrice && (
            <span className="text-gray-400 text-xs line-through">¥{product.originalPrice.toFixed(1)}</span>
          )}
        </div>
        <div className="flex items-center justify-between mt-0.5">
          <div className="flex items-center gap-0.5">
            <Star size={11} className="fill-yellow-400 text-yellow-400" />
            <span className="text-[11px] text-gray-500">{product.rating.toFixed(1)}</span>
          </div>
          <span className="text-[11px] text-gray-400">已售{product.sales > 9999 ? `${(product.sales / 10000).toFixed(1)}万` : product.sales}</span>
        </div>
      </div>
    </div>
  );
}

export const ProductCard = memo(ProductCardBase);

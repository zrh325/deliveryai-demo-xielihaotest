import { Home, Search, ShoppingCart, User } from 'lucide-react';
import { useApp } from '@/store/AppContext';

interface Props {
  current: string;
  onNavigate: (page: string) => void;
}

export function BottomNav({ current, onNavigate }: Props) {
  const { cartCount } = useApp();
  const tabs = [
    { key: 'home', label: '首页', icon: Home },
    { key: 'search', label: '搜索', icon: Search },
    { key: 'cart', label: '购物车', icon: ShoppingCart, badge: cartCount },
    { key: 'profile', label: '我的', icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 flex items-center justify-around h-14 pb-safe">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const active = current === tab.key;
        return (
          <button
            key={tab.key}
            onClick={() => onNavigate(tab.key)}
            className={`flex flex-col items-center justify-center gap-0.5 flex-1 h-full transition-colors ${active ? 'text-orange-500' : 'text-gray-400'}`}
          >
            <div className="relative">
              <Icon size={22} fill={active ? 'currentColor' : 'none'} />
              {tab.badge ? (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] min-w-4 h-4 px-1 rounded-full flex items-center justify-center">
                  {tab.badge > 99 ? '99+' : tab.badge}
                </span>
              ) : null}
            </div>
            <span className="text-[10px]">{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

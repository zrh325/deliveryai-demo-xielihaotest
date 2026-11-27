import { ChevronLeft, Package, MapPin, Heart, Headphones, Settings, ChevronRight, Star } from 'lucide-react';
import { useApp } from '@/store/AppContext';
import type { PageName } from '@/types';

interface Props {
  onNavigate: (page: PageName) => void;
}

export function ProfilePage({ onNavigate }: Props) {
  const { orders, addresses } = useApp();

  const orderStatusCounts = {
    pending: orders.filter((o) => o.status === 'pending').length,
    paid: orders.filter((o) => o.status === 'paid').length,
    shipped: orders.filter((o) => o.status === 'shipped').length,
    completed: orders.filter((o) => o.status === 'completed').length,
  };

  const menuItems = [
    { icon: Package, label: '我的订单', onClick: () => onNavigate('orders') },
    { icon: MapPin, label: '收货地址', onClick: () => onNavigate('addresses') },
    { icon: Heart, label: '我的收藏', onClick: () => {} },
    { icon: Star, label: '我的评价', onClick: () => {} },
    { icon: Headphones, label: '联系客服', onClick: () => {} },
    { icon: Settings, label: '设置', onClick: () => {} },
  ];

  return (
    <div className="pb-14 min-h-screen bg-gray-50">
      {/* 头部背景 */}
      <div className="bg-gradient-to-b from-orange-500 to-orange-400 px-4 pt-10 pb-6">
        <div className="flex items-center gap-3">
          <div className="w-16 h-16 rounded-full bg-white/30 flex items-center justify-center text-3xl">😊</div>
          <div className="text-white">
            <p className="text-lg font-bold">淘宝用户</p>
            <p className="text-sm opacity-90 mt-0.5">会员等级：V3</p>
          </div>
          <button className="ml-auto">
            <Settings size={20} className="text-white" />
          </button>
        </div>
      </div>

      {/* 订单状态 */}
      <div className="bg-white mx-3 -mt-3 rounded-xl p-4 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-semibold text-gray-800">我的订单</span>
          <button onClick={() => onNavigate('orders')} className="text-xs text-gray-400 flex items-center">
            全部订单 <ChevronRight size={14} />
          </button>
        </div>
        <div className="grid grid-cols-4 gap-2">
          {[
            { label: '待付款', count: orderStatusCounts.pending, color: 'text-orange-500' },
            { label: '待发货', count: orderStatusCounts.paid, color: 'text-blue-500' },
            { label: '待收货', count: orderStatusCounts.shipped, color: 'text-purple-500' },
            { label: '已完成', count: orderStatusCounts.completed, color: 'text-green-500' },
          ].map((item) => (
            <button key={item.label} onClick={() => onNavigate('orders')} className="flex flex-col items-center gap-1">
              <span className={`text-lg font-bold ${item.color}`}>{item.count}</span>
              <span className="text-xs text-gray-500">{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 地址管理 */}
      <div className="bg-white mx-3 mt-3 rounded-xl overflow-hidden">
        {menuItems.map((item, i) => {
          const Icon = item.icon;
          return (
            <button
              key={i}
              onClick={item.onClick}
              className={`w-full flex items-center gap-3 px-4 py-3.5 ${i !== menuItems.length - 1 ? 'border-b border-gray-50' : ''}`}
            >
              <Icon size={18} className="text-gray-500" />
              <span className="flex-1 text-left text-sm text-gray-700">{item.label}</span>
              {item.label === '收货地址' && addresses.length > 0 && (
                <span className="text-xs text-gray-400">{addresses.length}个地址</span>
              )}
              <ChevronRight size={16} className="text-gray-300" />
            </button>
          );
        })}
      </div>

      {/* 我的资产 */}
      <div className="bg-white mx-3 mt-3 rounded-xl p-4">
        <p className="text-sm font-semibold text-gray-800 mb-3">我的资产</p>
        <div className="grid grid-cols-4 gap-2 text-center">
          <div><p className="text-lg font-bold text-orange-500">¥0</p><p className="text-xs text-gray-500 mt-0.5">余额</p></div>
          <div><p className="text-lg font-bold text-red-500">5</p><p className="text-xs text-gray-500 mt-0.5">红包</p></div>
          <div><p className="text-lg font-bold text-purple-500">12</p><p className="text-xs text-gray-500 mt-0.5">优惠券</p></div>
          <div><p className="text-lg font-bold text-green-500">3280</p><p className="text-xs text-gray-500 mt-0.5">积分</p></div>
        </div>
      </div>
    </div>
  );
}

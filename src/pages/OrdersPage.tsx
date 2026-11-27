import { ChevronLeft, Package, Clock, Truck, CheckCircle, X } from 'lucide-react';
import { useApp } from '@/store/AppContext';
import type { PageName } from '@/types';

interface Props {
  onNavigate: (page: PageName) => void;
}

const statusConfig = {
  pending: { label: '待付款', color: 'text-orange-500', icon: Clock },
  paid: { label: '待发货', color: 'text-blue-500', icon: Package },
  shipped: { label: '待收货', color: 'text-purple-500', icon: Truck },
  completed: { label: '已完成', color: 'text-green-500', icon: CheckCircle },
  cancelled: { label: '已取消', color: 'text-gray-400', icon: X },
};

export function OrdersPage({ onNavigate }: Props) {
  const { orders, payOrder, cancelOrder, confirmOrder } = useApp();

  return (
    <div className="pb-14 min-h-screen bg-gray-50">
      <div className="sticky top-0 z-40 bg-white px-3 py-3 flex items-center border-b border-gray-100">
        <button onClick={() => onNavigate('profile')}>
          <ChevronLeft size={22} className="text-gray-600" />
        </button>
        <span className="flex-1 text-center text-sm font-semibold text-gray-800">我的订单</span>
      </div>

      {orders.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-gray-400">
          <Package size={56} className="mb-4 opacity-20" />
          <p className="text-sm">还没有订单</p>
          <button onClick={() => onNavigate('home')} className="mt-4 px-6 py-2 bg-orange-500 text-white rounded-full text-sm">
            去购物
          </button>
        </div>
      ) : (
        <div className="p-3 space-y-3">
          {orders.map((order) => {
            const cfg = statusConfig[order.status];
            const Icon = cfg.icon;
            return (
              <div key={order.id} className="bg-white rounded-xl overflow-hidden">
                <div className="px-3 py-2.5 flex items-center justify-between border-b border-gray-50">
                  <span className="text-xs text-gray-400">订单号: {order.id.slice(-12)}</span>
                  <span className={`flex items-center gap-1 text-sm font-medium ${cfg.color}`}>
                    <Icon size={14} /> {cfg.label}
                  </span>
                </div>
                <div className="px-3 py-2">
                  {order.items.map((item) => (
                    <div key={item.productId} className="flex gap-2.5 py-1.5">
                      <img src={item.image} alt="" className="w-14 h-14 rounded-lg object-cover" />
                      <div className="flex-1">
                        <p className="text-sm text-gray-800 line-clamp-1">{item.name}</p>
                        <span className="text-xs text-gray-400">{item.sku}</span>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-700">¥{item.price.toFixed(1)}</p>
                        <p className="text-xs text-gray-400">x{item.quantity}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="px-3 py-2.5 border-t border-gray-50 flex items-center justify-between">
                  <span className="text-xs text-gray-500">{new Date(order.createdAt).toLocaleString('zh-CN')}</span>
                  <span className="text-sm">共{order.items.reduce((s, i) => s + i.quantity, 0)}件 合计：<span className="text-red-500 font-bold">¥{order.total.toFixed(1)}</span></span>
                </div>
                {order.status !== 'completed' && order.status !== 'cancelled' && (
                  <div className="px-3 py-2.5 border-t border-gray-50 flex gap-2 justify-end">
                    {order.status === 'pending' && (
                      <>
                        <button onClick={() => cancelOrder(order.id)} className="px-4 py-1.5 border border-gray-300 rounded-full text-sm text-gray-600">取消订单</button>
                        <button onClick={() => payOrder(order.id)} className="px-4 py-1.5 bg-orange-500 text-white rounded-full text-sm font-semibold">去支付</button>
                      </>
                    )}
                    {order.status === 'paid' && <span className="text-xs text-gray-400 self-center">等待商家发货</span>}
                    {order.status === 'shipped' && (
                      <button onClick={() => confirmOrder(order.id)} className="px-4 py-1.5 bg-orange-500 text-white rounded-full text-sm font-semibold">确认收货</button>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

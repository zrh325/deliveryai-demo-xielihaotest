import { useState, useCallback } from 'react';
import { ChevronLeft, MapPin, CheckCircle } from 'lucide-react';
import { useApp } from '@/store/AppContext';
import type { PageName, Order } from '@/types';

interface Props {
  onNavigate: (page: PageName) => void;
}

export function CheckoutPage({ onNavigate }: Props) {
  const { cart, cartTotal, placeOrder, addresses, currentAddress, setCurrentAddress } = useApp();
  const [paying, setPaying] = useState(false);
  const [paidOrder, setPaidOrder] = useState<Order | null>(null);
  const [showAddrList, setShowAddrList] = useState(false);

  const shippingFee = cartTotal > 99 ? 0 : 8;
  const finalTotal = cartTotal + shippingFee;

  const handlePay = useCallback(() => {
    setPaying(true);
    setTimeout(() => {
      const order = placeOrder(currentAddress);
      setPaying(false);
      setPaidOrder(order);
    }, 1500);
  }, [placeOrder, currentAddress]);

  if (paidOrder) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center pb-20">
        <CheckCircle size={64} className="text-green-500 mb-4" />
        <h2 className="text-lg font-bold text-gray-800">支付成功</h2>
        <p className="text-sm text-gray-400 mt-1">订单号: {paidOrder.id}</p>
        <p className="text-2xl font-bold text-red-500 mt-4">¥{finalTotal.toFixed(1)}</p>
        <div className="flex gap-3 mt-6">
          <button onClick={() => onNavigate('orders')} className="px-6 py-2.5 bg-orange-500 text-white rounded-full text-sm font-semibold">
            查看订单
          </button>
          <button onClick={() => onNavigate('home')} className="px-6 py-2.5 bg-gray-200 text-gray-600 rounded-full text-sm font-semibold">
            回到首页
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-20 min-h-screen bg-gray-50">
      <div className="sticky top-0 z-40 bg-white px-3 py-3 flex items-center border-b border-gray-100">
        <button onClick={() => onNavigate('cart')}><ChevronLeft size={22} className="text-gray-600" /></button>
        <span className="flex-1 text-center text-sm font-semibold text-gray-800">确认订单</span>
      </div>

      {/* 地址 */}
      <div className="bg-white px-4 py-3 mb-2" onClick={() => setShowAddrList(!showAddrList)}>
        {currentAddress ? (
          <div className="flex items-start gap-2">
            <MapPin size={18} className="text-orange-500 mt-0.5 shrink-0" />
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-gray-800 text-sm">{currentAddress.name}</span>
                <span className="text-sm text-gray-500">{currentAddress.phone}</span>
              </div>
              <p className="text-sm text-gray-600 mt-1">{currentAddress.detail}</p>
            </div>
            <span className="text-gray-400">&gt;</span>
          </div>
        ) : (
          <div className="flex items-center gap-2 text-gray-400">
            <MapPin size={18} />
            <span className="text-sm">请选择收货地址</span>
          </div>
        )}
      </div>

      {/* 地址选择列表 */}
      {showAddrList && (
        <div className="bg-white px-4 py-2 mb-2 border-t border-gray-100">
          {addresses.map((addr) => (
            <div key={addr.id} onClick={() => { setCurrentAddress(addr); setShowAddrList(false); }} className="py-2.5 border-b border-gray-50 last:border-0">
              <div className="flex items-center gap-2">
                <span className="font-medium text-gray-800 text-sm">{addr.name}</span>
                <span className="text-sm text-gray-500">{addr.phone}</span>
                {addr.isDefault && <span className="bg-orange-50 text-orange-500 text-[10px] px-1 rounded">默认</span>}
              </div>
              <p className="text-xs text-gray-500 mt-0.5">{addr.detail}</p>
            </div>
          ))}
        </div>
      )}

      {/* 商品列表 */}
      <div className="bg-white px-4 py-3 mb-2">
        <p className="text-sm font-semibold text-gray-800 mb-3">商品信息</p>
        {cart.map((item) => (
          <div key={item.productId} className="flex gap-3 py-2">
            <img src={item.image} alt="" className="w-14 h-14 rounded-lg object-cover" />
            <div className="flex-1">
              <p className="text-sm text-gray-800 line-clamp-2">{item.name}</p>
              <span className="text-xs text-gray-400">{item.sku}</span>
            </div>
            <div className="text-right">
              <p className="text-sm text-red-500">¥{item.price.toFixed(1)}</p>
              <p className="text-xs text-gray-400">x{item.quantity}</p>
            </div>
          </div>
        ))}
      </div>

      {/* 费用 */}
      <div className="bg-white px-4 py-3 mb-2 space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-500">商品金额</span>
          <span className="text-gray-800">¥{cartTotal.toFixed(1)}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-500">运费</span>
          <span className="text-gray-800">{shippingFee === 0 ? '免邮' : `¥${shippingFee}`}</span>
        </div>
        <div className="flex items-center justify-between pt-2 border-t border-gray-100">
          <span className="text-sm font-semibold text-gray-800">实付</span>
          <span className="text-red-500 font-bold text-xl">¥{finalTotal.toFixed(1)}</span>
        </div>
      </div>

      {/* 支付方式 */}
      <div className="bg-white px-4 py-3 mb-2">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-500">支付方式</span>
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 bg-blue-500 rounded text-white text-xs flex items-center justify-center">支</span>
            <span className="text-sm text-gray-800">支付宝(模拟)</span>
          </div>
        </div>
      </div>

      {/* 底部支付 */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-200 h-14 flex items-center px-4 justify-between">
        <div>
          <span className="text-sm text-gray-600">应付：</span>
          <span className="text-red-500 font-bold text-xl">¥{finalTotal.toFixed(1)}</span>
        </div>
        <button
          onClick={handlePay}
          disabled={paying || cart.length === 0}
          className={`h-10 px-8 rounded-full text-white font-semibold text-sm ${paying ? 'bg-gray-300' : 'bg-gradient-to-r from-orange-500 to-red-500'}`}
        >
          {paying ? '支付中...' : '立即支付'}
        </button>
      </div>
    </div>
  );
}

import { useState, useCallback } from 'react';
import { ChevronLeft, Plus, Trash2, MapPin, X } from 'lucide-react';
import { useApp } from '@/store/AppContext';
import type { PageName } from '@/types';

interface Props {
  onNavigate: (page: PageName) => void;
}

export function AddressesPage({ onNavigate }: Props) {
  const { addresses, addAddress, removeAddress, setDefaultAddress } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [detail, setDetail] = useState('');

  const handleAdd = useCallback(() => {
    if (!name.trim() || !phone.trim() || !detail.trim()) return;
    addAddress({ name, phone, detail, isDefault: addresses.length === 0 });
    setName(''); setPhone(''); setDetail('');
    setShowForm(false);
  }, [name, phone, detail, addAddress, addresses.length]);

  return (
    <div className="pb-14 min-h-screen bg-gray-50">
      <div className="sticky top-0 z-40 bg-white px-3 py-3 flex items-center justify-between border-b border-gray-100">
        <button onClick={() => onNavigate('profile')}><ChevronLeft size={22} className="text-gray-600" /></button>
        <span className="text-sm font-semibold text-gray-800">收货地址</span>
        <button onClick={() => setShowForm(true)}><Plus size={20} className="text-orange-500" /></button>
      </div>

      <div className="p-3 space-y-3">
        {addresses.map((addr) => (
          <div key={addr.id} className="bg-white rounded-xl p-3">
            <div className="flex items-start gap-2">
              <MapPin size={18} className="text-orange-500 mt-0.5 shrink-0" />
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-gray-800 text-sm">{addr.name}</span>
                  <span className="text-sm text-gray-500">{addr.phone}</span>
                  {addr.isDefault && <span className="bg-orange-50 text-orange-500 text-[10px] px-1.5 py-0.5 rounded">默认</span>}
                </div>
                <p className="text-sm text-gray-600 mt-1">{addr.detail}</p>
                <div className="flex gap-3 mt-2">
                  {!addr.isDefault && (
                    <button onClick={() => setDefaultAddress(addr.id)} className="text-xs text-blue-500">设为默认</button>
                  )}
                  <button onClick={() => removeAddress(addr.id)} className="text-xs text-red-400 flex items-center gap-1">
                    <Trash2 size={12} /> 删除
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
        {addresses.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400">
            <MapPin size={48} className="mb-3 opacity-20" />
            <p className="text-sm">还没有收货地址</p>
          </div>
        )}
      </div>

      {/* 新增地址弹窗 */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-end" onClick={() => setShowForm(false)}>
          <div className="absolute inset-0 bg-black/40" />
          <div className="relative bg-white w-full rounded-t-2xl p-4" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <span className="font-semibold text-gray-800">新增收货地址</span>
              <button onClick={() => setShowForm(false)}><X size={20} className="text-gray-400" /></button>
            </div>
            <div className="space-y-3">
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="收货人姓名" className="w-full px-3 py-2.5 bg-gray-100 rounded-lg text-sm outline-none" />
              <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="手机号" className="w-full px-3 py-2.5 bg-gray-100 rounded-lg text-sm outline-none" />
              <textarea value={detail} onChange={(e) => setDetail(e.target.value)} placeholder="详细地址" rows={3} className="w-full px-3 py-2.5 bg-gray-100 rounded-lg text-sm outline-none resize-none" />
              <button onClick={handleAdd} className="w-full h-11 bg-orange-500 text-white rounded-full font-semibold text-sm">保存</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

import type { Product } from '@/types';

// 使用 picsum.photos 作为占位图片，稳定可访问
const img = (seed: string) => `https://picsum.photos/seed/${seed}/400/400`;

export const categories = [
  { id: 'all', name: '推荐', icon: '🔥' },
  { id: 'digital', name: '数码', icon: '📱' },
  { id: 'clothing', name: '服饰', icon: '👗' },
  { id: 'beauty', name: '美妆', icon: '💄' },
  { id: 'food', name: '美食', icon: '🍜' },
  { id: 'home', name: '家居', icon: '🛋️' },
  { id: 'sports', name: '运动', icon: '⚽' },
  { id: 'books', name: '图书', icon: '📚' },
  { id: 'baby', name: '母婴', icon: '🍼' },
  { id: 'pet', name: '宠物', icon: '🐱' },
];

export const banners = [
  { id: 1, image: 'https://picsum.photos/seed/banner1/750/300', title: '双十一大促 · 全场最低3折', color: 'from-red-500 to-orange-500' },
  { id: 2, image: 'https://picsum.photos/seed/banner2/750/300', title: '数码新品 · 首发体验', color: 'from-blue-500 to-purple-500' },
  { id: 3, image: 'https://picsum.photos/seed/banner3/750/300', title: '美妆盛典 · 买一送一', color: 'from-pink-500 to-rose-500' },
  { id: 4, image: 'https://picsum.photos/seed/banner4/750/300', title: '家居焕新 · 装修季特惠', color: 'from-green-500 to-teal-500' },
];

const productNames: Record<string, string[]> = {
  digital: ['蓝牙耳机 Pro Max', '智能手表 Series 9', '机械键盘 RGB', '4K 显示器 27寸', '无线充电器', 'USB-C 扩展坞', '游戏鼠标轻量化', '便携投影仪'],
  clothing: ['纯棉卫衣 oversize', '修身牛仔裤', '防晒衣冰丝', '运动套装男', '连衣裙法式', '羊毛大衣中长款', '速干T恤 5件装', '针织开衫'],
  beauty: ['烟酰胺精华液', '水润气垫BB霜', '氨基酸洗面奶', '变色唇膏', '防晒霜SPF50+', '卸妆油深层清洁', '面膜补水10片', '香水小样礼盒'],
  food: ['螺蛳粉 3袋装', '坚果大礼包', '黑咖啡 100条', '芒果干 250g', '全麦面包低脂', '牛奶 12盒装', '辣条大包50根', '蜂蜜土蜂蜜'],
  home: ['四件套纯棉', '收纳箱大容量', '乳胶枕记忆枕', '落地灯北欧', '加湿器静音', '拖把免手洗', '保温壶 316不锈钢', '收纳盒桌面'],
  sports: ['瑜伽垫加厚', '哑铃可调节', '跳绳计数', '跑步速干衣', '筋膜枪mini', '篮球室内外', '护膝运动防护', '运动水壶大容量'],
  books: ['JavaScript高级编程', '三体全套', '经济学原理', '考研英语真题', '儿童绘本10册', '民法典解读', 'Python数据分析', '活着余华'],
  baby: ['纸尿裤 NB码', '婴儿湿巾80抽', '奶粉 3段 800g', '辅食碗吸盘', '婴儿推车可坐躺', '安抚奶嘴', '宝宝连体衣', '积木拼装玩具'],
  pet: ['猫粮 10kg', '狗粮通用型', '猫砂豆腐砂', '宠物牵引绳', '自动喂食器', '猫抓瓦楞纸', '宠物沐浴露', '仓鼠跑轮静音'],
};

function generateProducts(): Product[] {
  const products: Product[] = [];
  let id = 1;
  for (const [cat, names] of Object.entries(productNames)) {
    for (const name of names) {
      const price = Math.floor(Math.random() * 9000 + 100) / 10;
      const originalPrice = Math.floor(price * (Math.random() * 0.5 + 1.2)) / 10;
      products.push({
        id: id++,
        name,
        price,
        originalPrice: originalPrice > price ? originalPrice : undefined,
        image: img(`p${id}`),
        category: cat,
        description: `${name}，精选优质材料，品质保证。限时优惠，售完即止。支持七天无理由退换，正品保障，假一赔十。`,
        sales: Math.floor(Math.random() * 50000 + 100),
        rating: Math.floor(Math.random() * 10 + 40) / 10,
        stock: Math.floor(Math.random() * 1000 + 50),
        tags: Math.random() > 0.5 ? ['包邮'] : Math.random() > 0.3 ? ['包邮', '正品'] : ['限时特惠'],
      });
    }
  }
  return products;
}

export const products: Product[] = generateProducts();

export function getProductById(id: number): Product | undefined {
  return products.find((p) => p.id === id);
}

export function searchProducts(keyword: string, category?: string, sortBy?: 'default' | 'price-asc' | 'price-desc' | 'sales'): Product[] {
  let result = products;
  if (category && category !== 'all') {
    result = result.filter((p) => p.category === category);
  }
  if (keyword.trim()) {
    const kw = keyword.toLowerCase();
    result = result.filter((p) => p.name.toLowerCase().includes(kw) || p.tags.some((t) => t.includes(keyword)));
  }
  switch (sortBy) {
    case 'price-asc': result = [...result].sort((a, b) => a.price - b.price); break;
    case 'price-desc': result = [...result].sort((a, b) => b.price - a.price); break;
    case 'sales': result = [...result].sort((a, b) => b.sales - a.sales); break;
  }
  return result;
}

export const hotSearchKeywords = ['蓝牙耳机', '羽绒服', '面霜', '螺蛳粉', '机械键盘', '猫粮', '瑜伽垫', '三体'];

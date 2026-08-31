import React, { useState, useEffect } from 'react';

// --- ข้อมูลโปรโมชั่นบางจาก ---
const bangchakPromos = [
  {
    id: 1,
    title: 'ฟรี! น้ำดื่ม 1 ขวดใหญ่ (1.5 ลิตร)',
    desc: 'เมื่อเติมน้ำมันชนิดใดก็ได้ ครบทุก 1,000 บาท (สำหรับสมาชิกบางจากกรีนไมลส์)',
    date: '1 - 31 ส.ค. 69',
    badge: 'โปรโมชั่นน้ำมัน',
    bg: 'from-emerald-500 to-teal-700'
  },
  {
    id: 2,
    title: 'ขยายระยะเวลาแรง! รับเน็ตเต็มสปีด',
    desc: 'สมาชิกรถบรรทุกเติมดีเซล S รับแพ็กเกจเน็ต AIS/True ฟรี 30 วัน',
    date: '1 มี.ค. 69 - 31 ส.ค. 69',
    badge: 'ดีเซล S',
    bg: 'from-blue-600 to-indigo-800'
  },
  {
    id: 3,
    title: 'รับเครดิตเงินคืนสูงสุด 3%*',
    desc: 'เมื่อเติมน้ำมันบางจาก ผ่านบัตรเครดิตโลตัส ไม่มีขั้นต่ำ ไม่ต้องลงทะเบียน',
    date: '1 ม.ค. 69 - 31 ธ.ค. 69',
    badge: 'บัตรเครดิต',
    bg: 'from-amber-500 to-orange-600'
  }
];

// --- ข้อมูลร้านค้าพร้อมเมนูและราคา ---
const initialStoresData = [
  {
    id: 'inthanin',
    name: 'Inthanin สาขา บางจาก B5',
    category: 'กาแฟ / เครื่องดื่ม',
    time: '06:00 - 19:00 น.',
    status: 'เปิดบริการ',
    isOpen: true,
    rating: 4.8,
    reviewsCount: 124,
    locationZone: 'โซน A (ติดหัวจ่ายน้ำมันหลัก)',
    lineUrl: 'https://line.me',
    phone: '036-888999',
    coverImage: 'https://uniquedesign.bangchakmarketplace.com/upload/gas_station/img_2305151139453.jpg',
    menuList: [
      { id: 'm1', name: 'เอสเพรสโซเย็น (Iced Espresso)', price: 60, img: 'https://img.wongnai.com/p/400x0/2022/12/21/564e019ebfee4b79ab774af63026f2db.jpg' },
      { id: 'm2', name: 'ชาไทยเย็น (Iced Thai Tea)', price: 55, img: 'https://img.wongnai.com/p/800x0/2023/01/16/0cbfdacba63841ecb616bd9d06dd3bb1.jpg' },
      { id: 'm3', name: 'โฮจิฉะ ลาเต้ (Hojicha Latte)', price: 65, img: 'https://img.wongnai.com/p/256x256/2023/01/16/e7e1b8e9eb5947e0bada37ef4960e598.jpg' }
    ],
    reviews: [
      { id: 1, author: 'สมชาย สายกาแฟ', rating: 5, comment: 'กาแฟเข้มข้น รสชาติดี บริการรวดเร็วมากครับ', date: '10 ส.ค. 2026', image: '' }
    ]
  },
  {
    id: 'ozawa-ramen',
    name: 'Ramen Ozawa x KaraageKyoudai สระบุรี',
    category: 'ราเมง / ไก่คาราอาเกะ',
    time: '10:00 - 21:00 น.',
    status: 'เปิดบริการ',
    isOpen: true,
    rating: 4.9,
    reviewsCount: 210,
    locationZone: 'โซน B (อาคารพาณิชย์กลาง)',
    lineUrl: 'https://line.me',
    phone: '036-123456',
    coverImage: 'https://images.openai.com/static-rsc-4/XcABN9ODVmDvGCT19sZvdcPAW0_AdZ3h_nL8-0g2cALqRfXsV5mdH1k5_a392XaEnA5P5CorjZd7K33-AVxGrOGmFYQQCkj6CEGoEYfVoT1Y5-MBe3c2aLM843ysl6YQxhYTPZ_UmCmSfhdpnGmLCFX0HGSqp477H1sa52qSaiTnW6cFtf7KiEaCXoEiEQUA?purpose=fullsize',
    menuList: [
      { id: 'm4', name: 'โอซาวะ ราเมง ซิกเนเจอร์', price: 149, img: 'https://images.openai.com/static-rsc-4/9tOtcj2NuVtgC7Aaz98omAYIPe_qyYqabeVQi1dzI_hqEKealjT9YeQpCpDH54gNqNjogfjhjHcyK3ASYjZBmNxEKObXEk6Ff3IGpvhX95F69vwHOLPJx_ppKlIvbIcY90Ha9XOyBOG-UIT-g7JRuo0nb3ozXCdHuqNWLP399wcCGWmRQiDa1W9kozRsFHO3?purpose=fullsize' },
      { id: 'm5', name: 'ไก่ทอดคาราอาเกะ สไตล์ญี่ปุ่น', price: 89, img: 'https://images.openai.com/static-rsc-4/XcABN9ODVmDvGCT19sZvdcPAW0_AdZ3h_nL8-0g2cALqRfXsV5mdH1k5_a392XaEnA5P5CorjZd7K33-AVxGrOGmFYQQCkj6CEGoEYfVoT1Y5-MBe3c2aLM843ysl6YQxhYTPZ_UmCmSfhdpnGmLCFX0HGSqp477H1sa52qSaiTnW6cFtf7KiEaCXoEiEQUA?purpose=fullsize' }
    ],
    reviews: [
      { id: 1, author: 'นักชิม สระบุรี', rating: 5, comment: 'เส้นราเมงเหนียวนุ่ม ซุปเข้มข้น ไก่ทอดกรอบนอกนุ่มใน!', date: '15 ส.ค. 2026', image: '' }
    ]
  },
  {
    id: 'kaiwan-sushi',
    name: 'ไข่หวานบ้านซูชิ ปั๊มบางจาก B5 Avenue',
    category: 'ซูชิ / อาหารญี่ปุ่น',
    time: '10:00 - 20:30 น.',
    status: 'เปิดบริการ',
    isOpen: true,
    rating: 4.7,
    reviewsCount: 88,
    locationZone: 'โซน B (ใกล้จุดล้างรถ)',
    lineUrl: 'https://line.me',
    phone: '036-333444',
    coverImage: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8OYXzYKais7eRxcn31GGDojPW9ukVpYgW2_u5qZl-yiP4R39IoljVsVtK&s=10',
    menuList: [
      { id: 'm6', name: 'เซ็ตซูชิแซลมอนรวม', price: 180, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVBgkJq15agh4Foawe8Io1bNmwu5dktfxgPAfp-QnZ4Q&s' },
      { id: 'm7', name: 'แซลมอนซาชิมิ (สดพิเศษ)', price: 220, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIZoqX2KgXPO2OLjbE18Dhfn6S25ZkJaQGEMkljI_YDQ&s' },
      { id: 'm8', name: 'ข้าวหน้าเนื้อออสเตรเลีย', price: 139, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqVPJ_QplfdIIBm638z1b752C-0oLmqoZrIl85tGCCOJMX4Bo1uOB90iU&s=10' }
    ],
    reviews: [
      { id: 1, author: 'น้องปลา แซลมอน', rating: 5, comment: 'ซาชิมิสดมากๆ คำใหญ่เต็มปากเต็มคำ', date: '20 ส.ค. 2026', image: '' }
    ]
  }
];

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const [stores, setStores] = useState(initialStoresData);
  const [selectedCategory, setSelectedCategory] = useState('ทั้งหมด');
  const [selectedStore, setSelectedStore] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  // --- Cart & Order State ---
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);

  // --- Review Form State ---
  const [reviewerName, setReviewerName] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewImage, setReviewImage] = useState(null);

  // --- Timer State ---
  const [timeLeft, setTimeLeft] = useState({ hours: 4, minutes: 25, seconds: 30 });

  // Mode States
  const [activeTab, setActiveTab] = useState('user');

  // Timer Effect
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === 'admin' && password === '1234') {
      setIsLoggedIn(true);
      setLoginError('');
    } else {
      setLoginError('ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง');
    }
  };

  const toggleStoreStatus = (storeId) => {
    setStores(prev =>
      prev.map(s => {
        if (s.id === storeId) {
          const newStatus = !s.isOpen;
          return { ...s, isOpen: newStatus, status: newStatus ? 'เปิดบริการ' : 'ปิดชั่วคราว' };
        }
        return s;
      })
    );
  };

  // Cart Handlers
  const addToCart = (item) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const removeFromCart = (itemId) => {
    setCart(prev => prev.filter(i => i.id !== itemId));
  };

  const updateQty = (itemId, delta) => {
    setCart(prev =>
      prev.map(i => {
        if (i.id === itemId) {
          const newQty = i.qty + delta;
          return newQty > 0 ? { ...i, qty: newQty } : i;
        }
        return i;
      })
    );
  };

  const totalCartPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleCheckout = () => {
    if (cart.length === 0) return;
    setOrderSuccess(true);
    setCart([]);
    setTimeout(() => {
      setOrderSuccess(false);
      setIsCartOpen(false);
    }, 3000);
  };

  // Image Upload Handler
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setReviewImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Submit Review Handler
  const handleAddReview = (e) => {
    e.preventDefault();
    if (!reviewerName.trim() || !reviewComment.trim()) return;

    const newReview = {
      id: Date.now(),
      author: reviewerName,
      rating: Number(reviewRating),
      comment: reviewComment,
      date: 'วันนี้',
      image: reviewImage || ''
    };

    const updatedStore = {
      ...selectedStore,
      reviews: [newReview, ...(selectedStore.reviews || [])],
      reviewsCount: selectedStore.reviewsCount + 1
    };

    setSelectedStore(updatedStore);
    setStores(prev => prev.map(s => s.id === updatedStore.id ? updatedStore : s));

    // Reset Form
    setReviewerName('');
    setReviewComment('');
    setReviewRating(5);
    setReviewImage(null);
  };

  const categories = ['ทั้งหมด', 'กาแฟ / เครื่องดื่ม', 'ราเมง / ไก่คาราอาเกะ', 'ซูชิ / อาหารญี่ปุ่น'];

  const filteredStores = stores.filter((store) => {
    const matchesCategory = selectedCategory === 'ทั้งหมด' || store.category.includes(selectedCategory.split(' / ')[0]);
    const matchesSearch = store.name.toLowerCase().includes(searchQuery.toLowerCase()) || store.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // --- 1. หน้า Login ---
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4 relative overflow-hidden select-none">
        <div className="absolute top-10 left-10 w-96 h-96 bg-emerald-500/25 rounded-full blur-[120px] animate-pulse pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-orange-500/25 rounded-full blur-[120px] animate-pulse pointer-events-none" />

        <div className="relative w-full max-w-md group">
          <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 via-teal-400 to-orange-500 rounded-[32px] blur-md opacity-75 group-hover:opacity-100 transition duration-1000 animate-pulse" />

          <div className="relative w-full bg-slate-900/90 backdrop-blur-2xl border border-white/10 rounded-[30px] p-8 shadow-2xl overflow-hidden">
            <div className="flex flex-col items-center mb-6 relative z-10">
              <div className="relative group/logo">
                <div className="absolute -inset-2 bg-gradient-to-r from-emerald-500 to-orange-500 rounded-3xl blur opacity-70 group-hover/logo:opacity-100 transition duration-300" />
                <div className="relative w-20 h-20 bg-gradient-to-tr from-emerald-600 via-teal-500 to-amber-500 rounded-3xl flex items-center justify-center text-4xl font-black text-slate-950 shadow-2xl transform group-hover/logo:scale-110 group-hover/logo:rotate-3 transition duration-300">
                  B5
                </div>
              </div>

              <h1 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-white to-orange-400 mt-4 tracking-wide text-center">
                ระบบจัดการ B5 AVENUE
              </h1>
              <p className="text-xs text-emerald-400/80 mt-1 font-medium tracking-wider">BANGCHAK STATION SARABURI</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4 relative z-10">
              {loginError && (
                <div className="bg-red-500/10 border border-red-500/50 text-red-400 text-xs p-3 rounded-xl text-center font-medium animate-bounce shadow-lg">
                  ⚠️ {loginError}
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">ชื่อผู้ใช้งาน</label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="admin"
                  className="w-full bg-slate-950/80 border border-slate-700/80 rounded-2xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/30 transition"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">รหัสผ่าน</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="1234"
                  className="w-full bg-slate-950/80 border border-slate-700/80 rounded-2xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/30 transition"
                  required
                />
              </div>

              <div className="relative pt-2">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-emerald-500 to-teal-400 rounded-2xl blur opacity-60 hover:opacity-100 transition duration-300" />
                <button
                  type="submit"
                  className="relative w-full bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-500 hover:from-emerald-400 hover:to-teal-300 text-slate-950 font-black py-4 rounded-2xl shadow-xl transition transform active:scale-95 flex items-center justify-center gap-2"
                >
                  ⚡ เข้าสู่ระบบจัดการ
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    );
  }

  // --- 2. หน้าดูรายละเอียดร้านค้า สั่งอาหาร & เขียนรีวิว ---
  if (selectedStore) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 relative">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <button
              onClick={() => setSelectedStore(null)}
              className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 font-bold bg-slate-900/90 px-4 py-2.5 rounded-xl border border-emerald-500/30 hover:border-emerald-500 transition shadow-md"
            >
              ← กลับหน้าหลักร้านทั้งหมด
            </button>

            {/* Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 font-black px-5 py-2.5 rounded-xl flex items-center gap-2 shadow-lg hover:scale-105 transition"
            >
              🛒 ตะกร้าของฉัน
              {cart.length > 0 && (
                <span className="bg-orange-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center shadow animate-bounce">
                  {cart.reduce((a, b) => a + b.qty, 0)}
                </span>
              )}
            </button>
          </div>

          {/* Banner ร้านค้า */}
          <div className="relative h-72 md:h-96 rounded-3xl overflow-hidden mb-8 border border-emerald-500/20 shadow-2xl group">
            <img src={selectedStore.coverImage} alt={selectedStore.name} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className={`font-black px-3 py-1 rounded-full text-xs shadow ${selectedStore.isOpen ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950' : 'bg-red-500 text-white'}`}>
                    {selectedStore.status}
                  </span>
                  <span className="bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                    ⭐ {selectedStore.rating} ({selectedStore.reviewsCount} รีวิว)
                  </span>
                </div>
                <h1 className="text-3xl md:text-5xl font-black text-white drop-shadow-md">{selectedStore.name}</h1>
                <p className="text-slate-300 mt-1 text-sm">🕒 {selectedStore.time} | 📍 {selectedStore.locationZone}</p>
              </div>

              <div className="flex gap-3">
                <a href={selectedStore.lineUrl} target="_blank" rel="noreferrer" className="bg-green-500 hover:bg-green-400 text-slate-950 font-black px-5 py-3 rounded-2xl flex items-center gap-2 shadow-lg transition">
                  💬 คุย LINE
                </a>
                <a href={`tel:${selectedStore.phone}`} className="bg-slate-900/90 hover:bg-slate-800 text-white font-bold px-4 py-3 rounded-2xl border border-slate-700 transition">
                  📞 โทร {selectedStore.phone}
                </a>
              </div>
            </div>
          </div>

          {/* เมนูอาหารพร้อมสั่งซื้อ (ถอดปุ่มขยายออกแล้ว) */}
          <section className="bg-slate-900/50 border border-slate-800 p-6 rounded-3xl backdrop-blur-sm mb-10">
            <h2 className="text-2xl font-black mb-4 flex items-center gap-2 text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-200">
              🍔 สั่งอาหารออนไลน์ (Pre-order / Pickup)
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {selectedStore.menuList.map((menu) => (
                <div key={menu.id} className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden p-4 flex flex-col justify-between hover:border-emerald-500/40 transition group">
                  <div>
                    <div className="h-44 rounded-xl overflow-hidden mb-3 relative">
                      <img src={menu.img} alt={menu.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
                    </div>
                    <h3 className="font-bold text-white text-base mb-1">{menu.name}</h3>
                    <p className="text-emerald-400 font-black text-lg">฿{menu.price}</p>
                  </div>

                  <button
                    onClick={() => addToCart(menu)}
                    className="mt-4 w-full bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-slate-950 font-black py-2.5 rounded-xl shadow transition transform active:scale-95 flex items-center justify-center gap-1"
                  >
                    ➕ เพิ่มลงตะกร้า
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* --- ระบบเขียนรีวิวร้านอาหาร + อัปโหลดรูปภาพ --- */}
          <section className="bg-slate-900/50 border border-slate-800 p-6 rounded-3xl backdrop-blur-sm mb-10 space-y-8">
            <h2 className="text-2xl font-black text-amber-400 flex items-center gap-2">
              ⭐ รีวิวจากลูกค้า ({selectedStore.reviews?.length || 0})
            </h2>

            {/* ฟอร์มเขียนรีวิว */}
            <form onSubmit={handleAddReview} className="bg-slate-950 border border-slate-800 p-5 rounded-2xl space-y-4">
              <h3 className="font-bold text-white text-base flex items-center gap-2">✍️ เขียนรีวิวร้านนี้</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">ชื่อของคุณ</label>
                  <input
                    type="text"
                    value={reviewerName}
                    onChange={(e) => setReviewerName(e.target.value)}
                    placeholder="เช่น สมชาย สายกิน"
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-400 transition"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs text-slate-400 mb-1">ให้คะแนนดาว</label>
                  <select
                    value={reviewRating}
                    onChange={(e) => setReviewRating(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-amber-400 font-bold focus:outline-none focus:border-amber-400 transition"
                  >
                    <option value="5">⭐⭐⭐⭐⭐ (5 ดาว - ประทับใจมาก)</option>
                    <option value="4">⭐⭐⭐⭐ (4 ดาว - ดีมาก)</option>
                    <option value="3">⭐⭐⭐ (3 ดาว - พอใช้)</option>
                    <option value="2">⭐⭐ (2 ดาว - ควรปรับปรุง)</option>
                    <option value="1">⭐ (1 ดาว - ไม่ประทับใจ)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-1">ความคิดเห็นของคุณ</label>
                <textarea
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="แบ่งปันความประทับใจเกี่ยวกับรสชาติอาหารและการบริการ..."
                  rows="3"
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl p-4 text-sm text-white focus:outline-none focus:border-amber-400 transition"
                  required
                ></textarea>
              </div>

              {/* แนบรูปภาพรีวิว */}
              <div>
                <label className="block text-xs text-slate-400 mb-1">📷 แนบรูปภาพรีวิว (ถ้ามี)</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="w-full text-xs text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-slate-800 file:text-amber-400 hover:file:bg-slate-700 cursor-pointer"
                />
                {reviewImage && (
                  <div className="mt-3 relative w-32 h-32 rounded-xl overflow-hidden border border-amber-500/50">
                    <img src={reviewImage} alt="ตัวอย่างรูปรีวิว" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => setReviewImage(null)}
                      className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-[10px] font-bold"
                    >
                      ✕
                    </button>
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black px-6 py-2.5 rounded-xl shadow transition transform active:scale-95 flex items-center gap-2"
              >
                💬 โพสต์รีวิวเลย
              </button>
            </form>

            {/* รายการรีวิว */}
            <div className="space-y-4">
              {selectedStore.reviews && selectedStore.reviews.length > 0 ? (
                selectedStore.reviews.map((rev) => (
                  <div key={rev.id} className="bg-slate-950 border border-slate-800 p-4 rounded-2xl">
                    <div className="flex justify-between items-center mb-2">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-white text-sm">{rev.author}</span>
                        <span className="text-amber-400 text-xs font-bold">
                          {'⭐'.repeat(rev.rating)}
                        </span>
                      </div>
                      <span className="text-[10px] text-slate-500">{rev.date}</span>
                    </div>
                    <p className="text-slate-300 text-xs leading-relaxed">{rev.comment}</p>
                    {rev.image && (
                      <div className="mt-3 max-w-xs rounded-xl overflow-hidden border border-slate-800">
                        <img src={rev.image} alt="รูปรีวิว" className="w-full h-40 object-cover" />
                      </div>
                    )}
                  </div>
                ))
              ) : (
                <p className="text-center text-slate-500 text-sm py-4">ยังไม่มีรีวิว เป็นคนแรกที่รีวิวร้านนี้เลย!</p>
              )}
            </div>
          </section>
        </div>

        {/* Cart Drawer Overlay */}
        {isCartOpen && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex justify-end">
            <div className="w-full max-w-md bg-slate-900 border-l border-slate-800 h-full p-6 flex flex-col justify-between overflow-y-auto">
              <div>
                <div className="flex justify-between items-center pb-4 border-b border-slate-800">
                  <h2 className="text-xl font-black text-white flex items-center gap-2">🛒 ตะกร้าสินค้าของคุณ</h2>
                  <button onClick={() => setIsCartOpen(false)} className="text-slate-400 hover:text-white font-bold text-lg">✕</button>
                </div>

                {orderSuccess ? (
                  <div className="my-10 bg-emerald-500/20 border border-emerald-500/50 p-6 rounded-2xl text-center animate-pulse">
                    <div className="text-4xl mb-2">🎉</div>
                    <h3 className="text-emerald-400 font-black text-lg">สั่งอาหารสำเร็จแล้ว!</h3>
                    <p className="text-xs text-slate-300 mt-1">รายการสั่งซื้อของคุณถูกส่งไปยังร้านเรียบร้อย สามารถแวะรับสินค้าได้ทันที</p>
                  </div>
                ) : cart.length === 0 ? (
                  <div className="text-center text-slate-500 my-16">
                    <p className="text-4xl mb-2">🛍️</p>
                    <p className="text-sm">ไม่มีสินค้าในตะกร้า</p>
                  </div>
                ) : (
                  <div className="space-y-4 mt-4">
                    {cart.map((item) => (
                      <div key={item.id} className="bg-slate-950 p-3 rounded-xl border border-slate-800 flex justify-between items-center">
                        <div>
                          <h4 className="font-bold text-white text-sm">{item.name}</h4>
                          <p className="text-xs text-emerald-400 font-semibold">฿{item.price * item.qty}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button onClick={() => updateQty(item.id, -1)} className="w-7 h-7 bg-slate-800 text-white rounded-lg flex items-center justify-center font-bold">-</button>
                          <span className="text-sm font-bold w-4 text-center">{item.qty}</span>
                          <button onClick={() => updateQty(item.id, 1)} className="w-7 h-7 bg-slate-800 text-white rounded-lg flex items-center justify-center font-bold">+</button>
                          <button onClick={() => removeFromCart(item.id)} className="ml-2 text-red-400 text-xs hover:text-red-300">🗑️</button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {cart.length > 0 && !orderSuccess && (
                <div className="pt-4 border-t border-slate-800">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-slate-400 text-sm">ราคารวมทั้งหมด:</span>
                    <span className="text-2xl font-black text-emerald-400">฿{totalCartPrice}</span>
                  </div>
                  <button
                    onClick={handleCheckout}
                    className="w-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-slate-950 font-black py-4 rounded-2xl shadow-xl transition transform active:scale-95"
                  >
                    🚀 ยืนยันการสั่งซื้อ (Drive-thru / Pickup)
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  // --- 3. หน้าหลัก Dashboard ---
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 relative">
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <header className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center pb-6 border-b border-slate-800/80 gap-4 relative z-10">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-gradient-to-tr from-emerald-600 via-emerald-500 to-orange-500 rounded-2xl flex items-center justify-center text-3xl font-black shadow-lg shadow-emerald-500/30">
            B5
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
              <h1 className="text-2xl font-black tracking-wide text-white">ปั๊มบางจาก B5 Avenue สระบุรี</h1>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">ศูนย์รวมร้านอาหาร เครื่องดื่ม และบริการครบวงจร</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-slate-900 p-1 rounded-2xl border border-slate-800 flex gap-1">
            <button
              onClick={() => setActiveTab('user')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition ${activeTab === 'user' ? 'bg-emerald-500 text-slate-950 shadow' : 'text-slate-400 hover:text-white'}`}
            >
              🌐 หน้าสำหรับลูกค้า
            </button>
            <button
              onClick={() => setActiveTab('admin')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition ${activeTab === 'admin' ? 'bg-orange-500 text-slate-950 shadow' : 'text-slate-400 hover:text-white'}`}
            >
              ⚙️ หลังบ้าน (Admin)
            </button>
          </div>

          <button
            onClick={() => setIsLoggedIn(false)}
            className="bg-slate-900 hover:bg-red-500/20 text-xs text-red-400 font-bold px-4 py-2.5 rounded-xl border border-slate-800 hover:border-red-500/40 transition"
          >
            🚪 ออกจากระบบ
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto mt-8 space-y-10 relative z-10">
        {activeTab === 'admin' ? (
          /* โหมด ADMIN */
          <section className="bg-slate-900/90 border border-orange-500/30 p-6 rounded-3xl backdrop-blur-md shadow-2xl">
            <h2 className="text-2xl font-black text-orange-400 mb-2 flex items-center gap-2">⚙️ ระบบจัดการสถานะร้านค้า (Real-time Manager)</h2>
            <p className="text-xs text-slate-400 mb-6">ผู้ดูแลระบบสามารถคลิกเปิด/ปิด สถานะบริการของแต่ละร้านได้จากตรงนี้</p>

            <div className="space-y-4">
              {stores.map((store) => (
                <div key={store.id} className="bg-slate-950/70 border border-slate-800 p-4 rounded-2xl flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <img src={store.coverImage} alt={store.name} className="w-16 h-16 rounded-xl object-cover" />
                    <div>
                      <h3 className="font-bold text-white text-base">{store.name}</h3>
                      <p className="text-xs text-slate-400">{store.category} | {store.locationZone}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className={`text-xs font-bold px-3 py-1 rounded-full ${store.isOpen ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-red-500/20 text-red-400 border border-red-500/30'}`}>
                      {store.status}
                    </span>
                    <button
                      onClick={() => toggleStoreStatus(store.id)}
                      className={`px-4 py-2 rounded-xl text-xs font-black transition shadow ${store.isOpen ? 'bg-red-500 hover:bg-red-600 text-white' : 'bg-emerald-500 hover:bg-emerald-600 text-slate-950'}`}
                    >
                      {store.isOpen ? 'กดเพื่อปิดร้าน' : 'กดเพื่อเปิดร้าน'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ) : (
          /* โหมด USER */
          <>
            {/* Flash Sale Banner พร้อม Countdown Timer */}
            <section className="bg-gradient-to-r from-amber-500/20 via-orange-500/20 to-red-500/20 border border-orange-500/40 p-6 rounded-3xl flex flex-col md:flex-row justify-between items-center gap-6 shadow-2xl">
              <div>
                <span className="bg-orange-500 text-slate-950 font-black text-xs px-3 py-1 rounded-full uppercase tracking-wider animate-pulse">🔥 FLASH SALE TODAY</span>
                <h2 className="text-2xl font-black text-white mt-2">โปรโมชั่นพิเศษเฉพาะสมาชิกบางจาก B5</h2>
                <p className="text-xs text-slate-300 mt-1">รับส่วนลดอาหาร 15% ทุกร้านในโครงการเมื่อแสดงสลิปเติมน้ำมันบางจาก</p>
              </div>

              {/* Countdown Clock */}
              <div className="flex items-center gap-3 bg-slate-950/80 px-6 py-3 rounded-2xl border border-orange-500/30">
                <span className="text-xs font-bold text-slate-400">เหลือเวลาอีก:</span>
                <div className="flex gap-2 text-orange-400 font-mono font-black text-xl">
                  <span>{String(timeLeft.hours).padStart(2, '0')}</span>:
                  <span>{String(timeLeft.minutes).padStart(2, '0')}</span>:
                  <span className="text-white">{String(timeLeft.seconds).padStart(2, '0')}</span>
                </div>
              </div>
            </section>

            {/* Banner โปรโมชั่น */}
            <section>
              <h2 className="text-xl font-black text-white mb-4 flex items-center gap-2">⛽ สิทธิพิเศษ & โปรโมชั่นบางจาก B5</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {bangchakPromos.map((promo) => (
                  <div key={promo.id} className="bg-slate-900/80 border border-slate-800 p-5 rounded-2xl hover:border-emerald-500/50 transition relative overflow-hidden shadow-lg">
                    <span className={`text-[10px] font-black text-white px-3 py-1 rounded-full bg-gradient-to-r ${promo.bg} mb-3 inline-block shadow`}>
                      {promo.badge}
                    </span>
                    <h3 className="font-bold text-lg text-white mb-1">{promo.title}</h3>
                    <p className="text-slate-400 text-xs mb-3">{promo.desc}</p>
                    <div className="text-[11px] text-emerald-400 font-semibold">📅 ระยะเวลา: {promo.date}</div>
                  </div>
                ))}
              </div>
            </section>

            {/* แผนที่ผังโครงการ */}
            <section className="bg-gradient-to-r from-emerald-950/40 to-slate-900 border border-emerald-500/30 p-6 rounded-3xl flex flex-col md:flex-row justify-between items-center gap-6">
              <div>
                <span className="bg-emerald-500 text-slate-950 text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider">MAP & NAVIGATION</span>
                <h2 className="text-2xl font-black text-white mt-2">แผนที่ผังโครงการ B5 Avenue สระบุรี</h2>
                <p className="text-xs text-slate-400 mt-1">ตั้งอยู่ริมถนนใหญ่ เดินทางสะดวก มีที่จอดรถกว้างขวางและบริการครบวงจร</p>
              </div>

              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noreferrer"
                className="bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-slate-950 font-black px-6 py-3.5 rounded-2xl shadow-lg shadow-emerald-500/20 transition whitespace-nowrap flex items-center gap-2"
              >
                📍 เปิด Google Maps นำทางมายังปั๊ม
              </a>
            </section>

            {/* ฟิลเตอร์ & ตัวค้นหา */}
            <section className="space-y-4">
              <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
                <h2 className="text-2xl font-black text-white">ร้านอาหารทั้งหมดในโครงการ ({filteredStores.length})</h2>

                <input
                  type="text"
                  placeholder="🔍 ค้นหาร้านอาหาร, กาแฟ, ราเมง..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full md:w-80 bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition"
                />
              </div>

              <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition ${
                      selectedCategory === cat
                        ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 shadow-md shadow-emerald-500/20'
                        : 'bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-white border border-slate-800'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </section>

            {/* การ์ดร้านค้า พร้อม Star Rating */}
            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredStores.map((store) => (
                <div
                  key={store.id}
                  onClick={() => setSelectedStore(store)}
                  className="bg-slate-900/80 border border-slate-800 rounded-3xl overflow-hidden cursor-pointer group hover:border-emerald-500/50 hover:shadow-2xl hover:shadow-emerald-500/10 transition duration-300 flex flex-col"
                >
                  <div className="h-56 w-full overflow-hidden relative">
                    <img src={store.coverImage} alt={store.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                    <div className={`absolute top-3 right-3 text-xs font-black px-3 py-1 rounded-full shadow ${store.isOpen ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950' : 'bg-red-500 text-white'}`}>
                      {store.status}
                    </div>

                    {/* Star Rating Badge */}
                    <div className="absolute bottom-3 left-3 bg-slate-950/80 backdrop-blur-md border border-slate-700/80 text-amber-400 text-xs font-bold px-2.5 py-1 rounded-xl flex items-center gap-1 shadow">
                      ⭐ {store.rating} ({store.reviewsCount})
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-bold text-lg text-white group-hover:text-emerald-400 transition">{store.name}</h3>
                      <p className="text-xs text-slate-400 mt-1">{store.category}</p>
                    </div>

                    <div className="mt-4 pt-4 border-t border-slate-800/80 flex justify-between items-center text-xs">
                      <span className="text-slate-400">🕒 {store.time}</span>
                      <span className="text-emerald-400 font-bold group-hover:translate-x-1 transition flex items-center gap-1">
                        สั่งอาหาร / ดูรีวิว →
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </section>
          </>
        )}
      </main>
    </div>
  );
}
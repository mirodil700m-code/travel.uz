/* ============================================
   TRAVELUZ - Tour Packages Data & Logic
   ============================================ */

const Packages = [
  {
    id: 1,
    name: 'Ekonom',
    duration: '3 kun / 2 tun',
    price: 890000,
    description: 'Byudjetga mos asosiy paket. Asosiy diqqatga sazovor joylar.',
    features: [
      'Mehmonxona (3 yulduz)',
      'Nonushta',
      'Guruh ekskursiyasi',
      'Transfer (aeroport)',
      'Gid xizmati'
    ],
    notIncluded: ['Tushlik/kechki ovqat', 'Shaxsiy gid', 'Sug\'urta'],
    image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=80',
    destinations: ['Samarqand', 'Buxoro'],
    type: 'Ekonom',
    popular: false
  },
  {
    id: 2,
    name: 'Standard',
    duration: '5 kun / 4 tun',
    price: 1650000,
    description: 'Eng mashhur paket. Qulaylik va sifat muvozanati.',
    features: [
      'Mehmonxona (4 yulduz)',
      'Nonushta + 1 kechki ovqat',
      'Individual transfer',
      'Professional gid',
      'Kirish chiptalari',
      'Sug\'urta'
    ],
    notIncluded: ['Shaxsiy xarajatlar', 'Qo\'shimcha ekskursiyalar'],
    image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80',
    destinations: ['Samarqand', 'Buxoro', 'Xiva'],
    type: 'Standard',
    popular: true
  },
  {
    id: 3,
    name: 'Premium',
    duration: '7 kun / 6 tun',
    price: 3200000,
    description: 'Hashamatli sayohat. Eng yaxshi mehmonxonalar va xizmat.',
    features: [
      'Mehmonxona (5 yulduz)',
      'To\'liq pansiyon',
      'VIP transfer',
      'Shaxsiy gid',
      'Barcha kirish chiptalari',
      'Sug\'urta + VIP lounge',
      'Spa seansi',
      'Fotografer'
    ],
    notIncluded: ['Shaxsiy xarajatlar'],
    image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=80',
    destinations: ['Samarqand', 'Buxoro', 'Xiva', 'Toshkent'],
    type: 'Premium',
    popular: true
  },
  {
    id: 4,
    name: 'Family',
    duration: '6 kun / 5 tun',
    price: 2400000,
    description: 'Oilaviy dam olish uchun maxsus. Bolalar uchun qulayliklar.',
    features: [
      'Oilaviy xona (4 yulduz)',
      'Nonushta',
      'Bolalar animatsiyasi',
      'Oilaviy ekskursiyalar',
      'Transfer',
      'Sug\'urta',
      'Bolalar o\'yin maydoni'
    ],
    notIncluded: ['Shaxsiy xarajatlar', 'Qo\'shimcha ovqatlar'],
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80',
    destinations: ['Chorvoq', 'Toshkent', 'Samarqand'],
    type: 'Family',
    popular: false
  },
  {
    id: 5,
    name: 'Adventure',
    duration: '4 kun / 3 tun',
    price: 1450000,
    description: 'Sarguzasht izlovchilar uchun. Tog\', piyoda yurish, ekstremal.',
    features: [
      'Kemping / lodj',
      'Ovqatlanish (camp)',
      'Professional instruktор',
      'Jihozlar ijarasi',
      'Transfer',
      'Sug\'urta (ekstremal)',
      'Fotografer'
    ],
    notIncluded: ['Shaxsiy jihozlar'],
    image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&q=80',
    destinations: ['Chorvoq', 'Chimyon', 'Beldersoy'],
    type: 'Adventure',
    popular: false
  },
  {
    id: 6,
    name: 'Weekend',
    duration: '2 kun / 1 tun',
    price: 550000,
    description: 'Qisqa dam olish. Dam olish kunlari uchun ideal.',
    features: [
      'Mehmonxona (3-4 yulduz)',
      'Nonushta',
      '1 kunlik ekskursiya',
      'Transfer',
      'Gid'
    ],
    notIncluded: ['Kechki ovqat', 'Sug\'urta'],
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=80',
    destinations: ['Samarqand', 'Chorvoq'],
    type: 'Weekend',
    popular: true
  }
];

function getPackageById(id) {
  return Packages.find(p => p.id === parseInt(id));
}

function renderPackageCard(pkg) {
  return `
    <div class="package-card ${pkg.popular ? 'featured' : ''}">
      <div class="package-header">
        <h3>${pkg.name}</h3>
        <div class="duration">${pkg.duration}</div>
        <div class="package-price">${formatPrice(pkg.price)} <span>/ kishi</span></div>
      </div>
      <div class="package-body">
        <p style="font-size:0.9rem;color:var(--gray-600);margin-bottom:16px">${pkg.description}</p>
        <ul class="package-features">
          ${pkg.features.map(f => `
            <li>
              <i data-lucide="check" class="check" style="width:16px;height:16px"></i>
              ${f}
            </li>
          `).join('')}
        </ul>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px">
          ${pkg.destinations.map(d => `<span class="amenity-tag">${d}</span>`).join('')}
        </div>
        <div style="display:flex;gap:10px">
          <a href="booking.html?package=${pkg.id}" class="btn btn-primary btn-block">Buyurtma berish</a>
        </div>
      </div>
    </div>
  `;
}

function renderPackagesGrid(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = Packages.map(p => renderPackageCard(p)).join('');
  if (typeof lucide !== 'undefined') lucide.createIcons();
}
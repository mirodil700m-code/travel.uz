/* ============================================
   TRAVELUZ - Destinations Data & Logic
   ============================================ */

const Destinations = [
  {
    id: 1,
    name: 'Samarqand',
    country: 'O\'zbekiston',
    region: 'Samarqand viloyati',
    description: 'Registon maydoni, Shohi Zinda va Afrosiyob bilan mashhur qadimiy ipak yo\'li shahri. Tarix va me\'morchilikning ajoyib uyg\'unligi.',
    fullDescription: 'Samarqand — O\'zbekistonning eng qadimiy va go\'zal shaharlaridan biri. Registon maydoni, Gur-Amir maqbarasi, Bibi-Xonim masjidi va Shohi Zinda majmuasi tashrif buyuruvchilarni hayratga soladi. Ipak yo\'lining markazida joylashgan bu shahar ming yillik tarixga ega.',
    price: 450000,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1596306499317-8490236098c8?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1596306499317-8490236098c8?w=800&q=80',
      'https://images.unsplash.com/photo-1548013146-72479768bada?w=800&q=80',
      'https://images.unsplash.com/photo-1626621341517-bbf3d9990a86?w=800&q=80'
    ],
    type: 'Madaniy',
    duration: '3 kun',
    popular: true
  },
  {
    id: 2,
    name: 'Buxoro',
    country: 'O\'zbekiston',
    region: 'Buxoro viloyati',
    description: 'Qadimiy madrasa, masjid va karvonsaroylar shahri. Buxoro — yashovchi muzey.',
    fullDescription: 'Buxoro — O\'rta Osiyoning eng qadimiy shaharlaridan biri. Ark qal\'asi, Poi Kalon majmuasi, Lyabi-Hauz, Chor-Minor va ko\'plab madrasalar shaharni o\'ziga xos qiladi. Bu yerda tarix har bir toshda yashaydi.',
    price: 420000,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?w=800&q=80',
      'https://images.unsplash.com/photo-1590073242678-70ee3fc28e8e?w=800&q=80',
      'https://images.unsplash.com/photo-1605649487212-47bdab064df7?w=800&q=80'
    ],
    type: 'Madaniy',
    duration: '2-3 kun',
    popular: true
  },
  {
    id: 3,
    name: 'Xiva',
    country: 'O\'zbekiston',
    region: 'Xorazm viloyati',
    description: 'Ichan-qal\'a — UNESCO merosi. Devorlar orasidagi ertak shahar.',
    fullDescription: 'Xiva — O\'rta Osiyoning eng yaxshi saqlangan qadimiy shaharlaridan. Ichan-qal\'a ichida 50 dan ortiq tarixiy yodgorlik joylashgan. Kaltaminor minora, Toshhovli saroyi va Juma masjidi unutilmas taassurot qoldiradi.',
    price: 480000,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1590074072786-a3360ce6d1f1?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1590074072786-a3360ce6d1f1?w=800&q=80',
      'https://images.unsplash.com/photo-1609137144813-7d9921338ff8?w=800&q=80',
      'https://images.unsplash.com/photo-1605649487212-47bdab064df7?w=800&q=80'
    ],
    type: 'Madaniy',
    duration: '2 kun',
    popular: true
  },
  {
    id: 4,
    name: 'Toshkent',
    country: 'O\'zbekiston',
    region: 'Toshkent shahri',
    description: 'O\'zbekiston poytaxti — zamonaviylik va an\'ananing uyg\'unligi.',
    fullDescription: 'Toshkent — O\'rta Osiyoning eng yirik shahri. Chorsu bozori, Mustaqillik maydoni, metro stansiyalari, amaliy san\'at muzeyi va zamonaviy savdo markazlari shaharni boy qiladi. Tog\' etaklariga yaqin joylashgan.',
    price: 350000,
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a86?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1626621341517-bbf3d9990a86?w=800&q=80',
      'https://images.unsplash.com/photo-1596306499317-8490236098c8?w=800&q=80',
      'https://images.unsplash.com/photo-1548013146-72479768bada?w=800&q=80'
    ],
    type: 'Shahар',
    duration: '2-4 kun',
    popular: true
  },
  {
    id: 5,
    name: 'Shahrisabz',
    country: 'O\'zbekiston',
    region: 'Qashqadaryo viloyati',
    description: 'Amir Temur tug\'ilgan joy. Oqsaroy va tarixiy yodgorliklar.',
    fullDescription: 'Shahrisabz — Amir Temurning vatani. Oqsaroy majmuasi, Dorut-Tilovat va Dorus-Saodat majmualari shaharning asosiy diqqatga sazovor joylari. Qadimiy me\'morchilikning ajoyib namunalari.',
    price: 380000,
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1609137144813-7d9921338ff8?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1609137144813-7d9921338ff8?w=800&q=80',
      'https://images.unsplash.com/photo-1590074072786-a3360ce6d1f1?w=800&q=80',
      'https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?w=800&q=80'
    ],
    type: 'Madaniy',
    duration: '1-2 kun',
    popular: false
  },
  {
    id: 6,
    name: 'Chorvoq',
    country: 'O\'zbekiston',
    region: 'Toshkent viloyati',
    description: 'Tog\' ko\'li, dam olish zonasi va sarguzashtlar makoni.',
    fullDescription: 'Chorvoq suv ombori — Toshkent yaqinidagi eng mashhur dam olish maskani. Tog\' manzaralari, suv sporti, kemping va dam olish uylari. Yozgi sezonda eng ko\'p tashrif buyuriladigan joy.',
    price: 280000,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80',
      'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=800&q=80'
    ],
    type: 'Tabiat',
    duration: '1-3 kun',
    popular: true
  },
  {
    id: 7,
    name: 'Istanbul',
    country: 'Turkiya',
    region: 'Marmara',
    description: 'Ikki qit\'ani birlashtirgan shahar. Tarix, madaniyat va zamonaviylik.',
    fullDescription: 'Istanbul — Yevropa va Osiyoni bog\'lovchi ajoyib shahar. Ayasofya, Moviy masjid, Topkapi saroyi, Kapali charshi va Bosfor ko\'prigi. Oshxona, savdo va tungi hayot bilan boy.',
    price: 1200000,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=800&q=80',
      'https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?w=800&q=80',
      'https://images.unsplash.com/photo-1527838832700-505925c7dcdd?w=800&q=80'
    ],
    type: 'Shahар',
    duration: '5-7 kun',
    popular: true
  },
  {
    id: 8,
    name: 'Dubai',
    country: 'BAA',
    region: 'Dubai',
    description: 'Kelajak shahri. Burj Xalifa, cho\'l va hashamatli hayot.',
    fullDescription: 'Dubai — dunyoning eng zamonaviy shaharlaridan. Burj Xalifa, Palm Jumeirah, Dubai Mall, cho\'l safari va hashamatli mehmonxonalar. Savdo, dam olish va sarguzashtlar uchun ideal.',
    price: 2500000,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80',
      'https://images.unsplash.com/photo-1518684079-3c830dcef090?w=800&q=80',
      'https://images.unsplash.com/photo-1582672060674-bc2bd808a8b5?w=800&q=80'
    ],
    type: 'Hashamatli',
    duration: '4-6 kun',
    popular: true
  },
  {
    id: 9,
    name: 'Maldiv orollari',
    country: 'Maldiv',
    region: 'Hind okeani',
    description: 'Jannat orollari. Oq qumli plyajlar va moviy suv.',
    fullDescription: 'Maldiv orollari — dunyoning eng go\'zal plyaj manzillaridan. Crystal-clear suv, suv ustidagi villalar, snorkelling va diving. Romantik dam olish va oilaviy ta\'til uchun mukammal.',
    price: 4500000,
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&q=80',
      'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=800&q=80',
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80'
    ],
    type: 'Plyaj',
    duration: '5-10 kun',
    popular: true
  },
  {
    id: 10,
    name: 'Parij',
    country: 'Fransiya',
    region: 'Ile-de-France',
    description: 'Sevgi shahri. Eyfel minorasi, Luvr va sharm.',
    fullDescription: 'Parij — san\'at, moda va gastronomiya poytaxti. Eyfel minorasi, Luvr muzeyi, Notre-Dame, Champs-Élysées va Seine daryosi. Romantik sayohatlar uchun eng yaxshi tanlov.',
    price: 3200000,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80',
      'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=800&q=80',
      'https://images.unsplash.com/photo-1522093007474-d86e9bf7ba6f?w=800&q=80'
    ],
    type: 'Shahар',
    duration: '4-7 kun',
    popular: true
  },
  {
    id: 11,
    name: 'Tbilisi',
    country: 'Gruziya',
    region: 'Tbilisi',
    description: 'Kavkazning yuragi. Qadimiy mahallalar va zamonaviy ruh.',
    fullDescription: 'Tbilisi — Gruziyaning go\'zal poytaxti. Eski shahar, Narikala qal\'asi, sulfur hammomlari, vino va mehmondo\'stlik. Kavkaz tabiati va madaniyatining ajoyib uyg\'unligi.',
    price: 950000,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1565008576549-57569a493712?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1565008576549-57569a493712?w=800&q=80',
      'https://images.unsplash.com/photo-1555993539-1732b0258235?w=800&q=80',
      'https://images.unsplash.com/photo-1626621341517-bbf3d9990a86?w=800&q=80'
    ],
    type: 'Madaniy',
    duration: '3-5 kun',
    popular: false
  },
  {
    id: 12,
    name: 'Bangkok',
    country: 'Tailand',
    region: 'Bangkok',
    description: 'Oltin ibodatxonalar, ko\'cha ovqatlari va tungi hayot.',
    fullDescription: 'Bangkok — Janubi-Sharqiy Osiyoning eng dinamik shahri. Buyuk Saroy, Wat Arun, floating marketlar, ko\'cha ovqatlari va shopping. Madaniyat va sarguzashtlarning ajoyib aralashmasi.',
    price: 1800000,
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1563492065599-3520f775eeed?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1563492065599-3520f775eeed?w=800&q=80',
      'https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=800&q=80',
      'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800&q=80'
    ],
    type: 'Shahар',
    duration: '4-6 kun',
    popular: false
  }
];

function formatPrice(price) {
  return new Intl.NumberFormat('uz-UZ').format(price) + ' so\'m';
}

function getDestinationById(id) {
  return Destinations.find(d => d.id === parseInt(id));
}

function renderDestinationCard(dest, showFav = true) {
  const isFav = typeof Storage !== 'undefined' && Storage.isFavorite(dest.id);
  return `
    <div class="card" data-id="${dest.id}">
      <div class="card-image">
        <img src="${dest.image}" alt="${dest.name}" loading="lazy">
        <span class="card-badge">${dest.type}</span>
        ${showFav ? `
        <button class="card-fav ${isFav ? 'active' : ''}" onclick="toggleFav(event, ${dest.id})" aria-label="Sevimli">
          <i data-lucide="heart" ${isFav ? 'fill="currentColor"' : ''}></i>
        </button>` : ''}
      </div>
      <div class="card-body">
        <div class="card-location">
          <i data-lucide="map-pin" style="width:14px;height:14px"></i>
          ${dest.country}
        </div>
        <h3 class="card-title">${dest.name}</h3>
        <p class="card-desc">${dest.description}</p>
        <div class="card-footer">
          <div class="card-price">${formatPrice(dest.price)} <span>/ kishi</span></div>
          <div class="card-rating">
            <i data-lucide="star" style="width:14px;height:14px;fill:currentColor"></i>
            ${dest.rating}
          </div>
        </div>
        <a href="destination-details.html?id=${dest.id}" class="btn btn-primary btn-sm btn-block mt-20" style="margin-top:12px">
          Batafsil ko'rish
        </a>
      </div>
    </div>
  `;
}

function renderDestinationsGrid(containerId, filter = null) {
  const container = document.getElementById(containerId);
  if (!container) return;

  let list = Destinations;
  if (filter === 'popular') {
    list = Destinations.filter(d => d.popular);
  } else if (filter && typeof filter === 'function') {
    list = Destinations.filter(filter);
  }

  container.innerHTML = list.map(d => renderDestinationCard(d)).join('');
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

function toggleFav(e, id) {
  e.preventDefault();
  e.stopPropagation();
  const isNowFav = Storage.toggleFavorite(id);
  const btn = e.currentTarget;
  btn.classList.toggle('active', isNowFav);
  if (typeof showToast === 'function') {
    showToast(isNowFav ? 'Sevimlilarga qo\'shildi!' : 'Sevimlilardan olib tashlandi', isNowFav ? 'success' : 'info');
  }
  if (typeof updateFavCount === 'function') updateFavCount();
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

function searchDestinations(query) {
  query = query.toLowerCase().trim();
  if (!query) return Destinations;
  return Destinations.filter(d =>
    d.name.toLowerCase().includes(query) ||
    d.country.toLowerCase().includes(query) ||
    d.region.toLowerCase().includes(query) ||
    d.type.toLowerCase().includes(query) ||
    d.description.toLowerCase().includes(query)
  );
}

function filterDestinations(options = {}) {
  let list = [...Destinations];
  if (options.type && options.type !== 'all') {
    list = list.filter(d => d.type === options.type);
  }
  if (options.country && options.country !== 'all') {
    list = list.filter(d => d.country === options.country);
  }
  if (options.minPrice) {
    list = list.filter(d => d.price >= options.minPrice);
  }
  if (options.maxPrice) {
    list = list.filter(d => d.price <= options.maxPrice);
  }
  if (options.query) {
    list = searchDestinations(options.query);
  }
  if (options.sort === 'price-asc') {
    list.sort((a, b) => a.price - b.price);
  } else if (options.sort === 'price-desc') {
    list.sort((a, b) => b.price - a.price);
  } else if (options.sort === 'rating') {
    list.sort((a, b) => b.rating - a.rating);
  }
  return list;
}
/* ============================================
   TRAVELUZ - Hotels Data & Logic
   ============================================ */

const Hotels = [
  {
    id: 1,
    name: 'Registon Palace Hotel',
    location: 'Samarqand',
    country: 'O\'zbekiston',
    price: 850000,
    rating: 4.8,
    stars: 5,
    type: 'Hashamatli',
    rooms: 120,
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80',
    amenities: ['Wi-Fi', 'Bassеyn', 'Spa', 'Restoran', 'Parking', 'Konditsioner'],
    description: 'Samarqand markazida joylashgan 5 yulduzli mehmonxona. Registon maydoniga yaqin.'
  },
  {
    id: 2,
    name: 'Buxoro Orient Star',
    location: 'Buxoro',
    country: 'O\'zbekiston',
    price: 650000,
    rating: 4.6,
    stars: 4,
    type: 'Biznes',
    rooms: 80,
    image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&q=80',
    amenities: ['Wi-Fi', 'Restoran', 'Parking', 'Konditsioner', 'Fitnes'],
    description: 'Buxoro eski shahrida joylashgan qulay mehmonxona.'
  },
  {
    id: 3,
    name: 'Xiva Silk Road',
    location: 'Xiva',
    country: 'O\'zbekiston',
    price: 520000,
    rating: 4.7,
    stars: 4,
    type: 'Butik',
    rooms: 35,
    image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80',
    amenities: ['Wi-Fi', 'Restoran', 'Konditsioner', 'Tarixiy dizayn'],
    description: 'Ichan-qal\'a yaqinida an\'anaviy uslubdagi butik mehmonxona.'
  },
  {
    id: 4,
    name: 'Tashkent City Hotel',
    location: 'Toshkent',
    country: 'O\'zbekiston',
    price: 720000,
    rating: 4.5,
    stars: 4,
    type: 'Biznes',
    rooms: 200,
    image: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80',
    amenities: ['Wi-Fi', 'Bassеyn', 'Spa', 'Restoran', 'Parking', 'Konferens', 'Fitnes'],
    description: 'Toshkent markazidagi zamonaviy biznes mehmonxona.'
  },
  {
    id: 5,
    name: 'Chorvoq Resort',
    location: 'Chorvoq',
    country: 'O\'zbekiston',
    price: 980000,
    rating: 4.9,
    stars: 5,
    type: 'Kurort',
    rooms: 60,
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80',
    amenities: ['Wi-Fi', 'Bassеyn', 'Spa', 'Restoran', 'Parking', 'Sport maydoni', 'Bolalar maydoni'],
    description: 'Chorvoq ko\'li bo\'yidagi hashamatli dam olish kurorti.'
  },
  {
    id: 6,
    name: 'Istanbul Bosphorus View',
    location: 'Istanbul',
    country: 'Turkiya',
    price: 2100000,
    rating: 4.8,
    stars: 5,
    type: 'Hashamatli',
    rooms: 150,
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80',
    amenities: ['Wi-Fi', 'Bassеyn', 'Spa', 'Restoran', 'Parking', 'Fitnes', 'Bar'],
    description: 'Bosfor manzarali 5 yulduzli mehmonxona.'
  },
  {
    id: 7,
    name: 'Dubai Marina Bay',
    location: 'Dubai',
    country: 'BAA',
    price: 3500000,
    rating: 4.9,
    stars: 5,
    type: 'Hashamatli',
    rooms: 300,
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80',
    amenities: ['Wi-Fi', 'Bassеyn', 'Spa', 'Restoran', 'Parking', 'Fitnes', 'Bar', 'Plyaj'],
    description: 'Dubai Marina da joylashgan hashamatli mehmonxona.'
  },
  {
    id: 8,
    name: 'Maldives Overwater Villa',
    location: 'Maldiv',
    country: 'Maldiv',
    price: 8500000,
    rating: 5.0,
    stars: 5,
    type: 'Kurort',
    rooms: 40,
    image: 'https://images.unsplash.com/photo-1439130490301-25e322d880dd?w=800&q=80',
    amenities: ['Wi-Fi', 'Bassеyn', 'Spa', 'Restoran', 'Plyaj', 'Diving', 'Private pool'],
    description: 'Suv ustidagi hashamatli villalar. Jannatdagi dam olish.'
  },
  {
    id: 9,
    name: 'Paris Elegance Hotel',
    location: 'Parij',
    country: 'Fransiya',
    price: 2800000,
    rating: 4.7,
    stars: 4,
    type: 'Butik',
    rooms: 75,
    image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80',
    amenities: ['Wi-Fi', 'Restoran', 'Bar', 'Konditsioner', 'Concierge'],
    description: 'Parij markazida joylashgan shinam butik mehmonxona.'
  },
  {
    id: 10,
    name: 'Tbilisi Old Town Inn',
    location: 'Tbilisi',
    country: 'Gruziya',
    price: 480000,
    rating: 4.5,
    stars: 3,
    type: 'Byudjet',
    rooms: 45,
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80',
    amenities: ['Wi-Fi', 'Restoran', 'Parking', 'Konditsioner'],
    description: 'Tbilisi eski shahrida qulay va arzon mehmonxona.'
  },
  {
    id: 11,
    name: 'Bangkok Riverside',
    location: 'Bangkok',
    country: 'Tailand',
    price: 950000,
    rating: 4.6,
    stars: 4,
    type: 'Biznes',
    rooms: 180,
    image: 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800&q=80',
    amenities: ['Wi-Fi', 'Bassеyn', 'Spa', 'Restoran', 'Parking', 'Fitnes'],
    description: 'Chao Phraya daryosi bo\'yidagi zamonaviy mehmonxona.'
  },
  {
    id: 12,
    name: 'Samarqand Garden Hotel',
    location: 'Samarqand',
    country: 'O\'zbekiston',
    price: 420000,
    rating: 4.3,
    stars: 3,
    type: 'Byudjet',
    rooms: 50,
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80',
    amenities: ['Wi-Fi', 'Restoran', 'Parking', 'Bog\''],
    description: 'Samarqandda oilaviy byudjet mehmonxona. Yashil bog\' bilan.'
  }
];

function getHotelById(id) {
  return Hotels.find(h => h.id === parseInt(id));
}

function renderHotelCard(hotel) {
  const isFav = typeof Storage !== 'undefined' && Storage.isHotelFav(hotel.id);
  const starsHtml = Array.from({length: 5}, (_, i) =>
    `<i data-lucide="star" style="width:14px;height:14px;${i < hotel.stars ? 'fill:currentColor' : ''}" class="${i < hotel.stars ? '' : 'empty'}"></i>`
  ).join('');

  return `
    <div class="hotel-card" data-id="${hotel.id}">
      <div class="hotel-image">
        <img src="${hotel.image}" alt="${hotel.name}" loading="lazy">
        <button class="card-fav ${isFav ? 'active' : ''}" onclick="toggleHotelFav(event, ${hotel.id})" style="position:absolute;top:12px;right:12px">
          <i data-lucide="heart"></i>
        </button>
      </div>
      <div class="hotel-info">
        <div class="stars" style="margin-bottom:6px">${starsHtml}</div>
        <h3>${hotel.name}</h3>
        <div class="hotel-location">
          <i data-lucide="map-pin" style="width:14px;height:14px"></i>
          ${hotel.location}, ${hotel.country}
        </div>
        <div class="hotel-amenities">
          ${hotel.amenities.slice(0, 5).map(a => `<span class="amenity-tag">${a}</span>`).join('')}
        </div>
        <p style="font-size:0.9rem;color:var(--gray-600);margin-bottom:12px">${hotel.description}</p>
        <div class="hotel-bottom">
          <div>
            <div class="hotel-price">${formatPrice(hotel.price)} <span>/ tun</span></div>
            <div class="card-rating" style="margin-top:4px">
              <i data-lucide="star" style="width:14px;height:14px;fill:currentColor"></i>
              ${hotel.rating} · ${hotel.rooms} xona
            </div>
          </div>
          <a href="booking.html?hotel=${hotel.id}" class="btn btn-primary btn-sm">Bron qilish</a>
        </div>
      </div>
    </div>
  `;
}

function renderHotelsList(containerId, hotels = Hotels) {
  const container = document.getElementById(containerId);
  if (!container) return;
  if (hotels.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <i data-lucide="building-2" style="width:48px;height:48px"></i>
        <h3>Mehmonxona topilmadi</h3>
        <p>Boshqa filtr parametrlarini sinab ko'ring</p>
      </div>
    `;
  } else {
    container.innerHTML = hotels.map(h => renderHotelCard(h)).join('');
  }
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

function toggleHotelFav(e, id) {
  e.preventDefault();
  e.stopPropagation();
  const isNow = Storage.toggleHotelFav(id);
  e.currentTarget.classList.toggle('active', isNow);
  if (typeof showToast === 'function') {
    showToast(isNow ? 'Mehmonxona sevimlilarga qo\'shildi!' : 'Sevimlilardan olib tashlandi', 'success');
  }
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

function filterHotels(options = {}) {
  let list = [...Hotels];
  if (options.location && options.location !== 'all') {
    list = list.filter(h => h.location === options.location);
  }
  if (options.type && options.type !== 'all') {
    list = list.filter(h => h.type === options.type);
  }
  if (options.stars && options.stars !== 'all') {
    list = list.filter(h => h.stars >= parseInt(options.stars));
  }
  if (options.minPrice) {
    list = list.filter(h => h.price >= options.minPrice);
  }
  if (options.maxPrice) {
    list = list.filter(h => h.price <= options.maxPrice);
  }
  if (options.amenity) {
    list = list.filter(h => h.amenities.includes(options.amenity));
  }
  if (options.query) {
    const q = options.query.toLowerCase();
    list = list.filter(h =>
      h.name.toLowerCase().includes(q) ||
      h.location.toLowerCase().includes(q) ||
      h.country.toLowerCase().includes(q)
    );
  }
  if (options.sort === 'price-asc') list.sort((a, b) => a.price - b.price);
  else if (options.sort === 'price-desc') list.sort((a, b) => b.price - a.price);
  else if (options.sort === 'rating') list.sort((a, b) => b.rating - a.rating);
  return list;
}
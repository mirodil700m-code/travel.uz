/* ============================================
   TRAVELUZ - Favorites Logic
   ============================================ */

function updateFavCount() {
  const count = Storage.getFavorites().length + Storage.getHotelFavs().length;
  document.querySelectorAll('.fav-count').forEach(el => {
    el.textContent = count;
    el.style.display = count > 0 ? 'flex' : 'none';
  });
}

function renderFavoritesPage() {
  const destContainer = document.getElementById('favDestinations');
  const hotelContainer = document.getElementById('favHotels');

  if (destContainer) {
    const favIds = Storage.getFavorites();
    const favs = Destinations.filter(d => favIds.includes(d.id));
    if (favs.length === 0) {
      destContainer.innerHTML = `
        <div class="empty-state">
          <i data-lucide="heart" style="width:48px;height:48px"></i>
          <h3>Sevimli yo'nalishlar yo'q</h3>
          <p>Yo'nalishlarni ko'rib, yurakcha tugmasini bosing</p>
          <a href="destinations.html" class="btn btn-primary" style="margin-top:16px">Yo'nalishlarni ko'rish</a>
        </div>
      `;
    } else {
      destContainer.innerHTML = `<div class="cards-grid">${favs.map(d => renderDestinationCard(d)).join('')}</div>`;
    }
  }

  if (hotelContainer) {
    const favIds = Storage.getHotelFavs();
    const favs = Hotels.filter(h => favIds.includes(h.id));
    if (favs.length === 0) {
      hotelContainer.innerHTML = `
        <div class="empty-state">
          <i data-lucide="building-2" style="width:48px;height:48px"></i>
          <h3>Sevimli mehmonxonalar yo'q</h3>
          <p>Mehmonxonalarni ko'rib, yurakcha tugmasini bosing</p>
          <a href="hotels.html" class="btn btn-primary" style="margin-top:16px">Mehmonxonalarni ko'rish</a>
        </div>
      `;
    } else {
      hotelContainer.innerHTML = `<div class="hotels-list">${favs.map(h => renderHotelCard(h)).join('')}</div>`;
    }
  }

  if (typeof lucide !== 'undefined') lucide.createIcons();
}

function renderDashboardBookings() {
  const container = document.getElementById('myBookings');
  if (!container) return;

  const bookings = Storage.getBookings();
  if (bookings.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <i data-lucide="calendar" style="width:48px;height:48px"></i>
        <h3>Bronlar yo'q</h3>
        <p>Hali hech qanday buyurtma bermagansiz</p>
        <a href="packages.html" class="btn btn-primary" style="margin-top:16px">Paketlarini ko'rish</a>
      </div>
    `;
    return;
  }

  container.innerHTML = bookings.map(b => `
    <div class="booking-item">
      <div style="width:60px;height:60px;background:linear-gradient(135deg,var(--primary),var(--secondary));border-radius:12px;display:flex;align-items:center;justify-content:center;color:white;flex-shrink:0">
        <i data-lucide="map" style="width:24px;height:24px"></i>
      </div>
      <div class="booking-item-info">
        <h4>${b.destination}</h4>
        <p>${b.name} · ${b.travelers} kishi · ${formatDate(b.date)}</p>
        <p style="font-size:0.8rem;color:var(--gray-400)">${b.id} · ${new Date(b.createdAt).toLocaleDateString('uz-UZ')}</p>
      </div>
      <span class="booking-status ${b.status}">${b.status === 'pending' ? 'Kutilmoqda' : 'Tasdiqlangan'}</span>
    </div>
  `).join('');

  if (typeof lucide !== 'undefined') lucide.createIcons();
}

function initDashboard() {
  // Tab switching
  document.querySelectorAll('.dashboard-nav a').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const tab = link.dataset.tab;
      if (!tab) return;

      document.querySelectorAll('.dashboard-nav a').forEach(a => a.classList.remove('active'));
      link.classList.add('active');

      document.querySelectorAll('.dashboard-tab').forEach(t => t.classList.remove('active'));
      const target = document.getElementById('tab-' + tab);
      if (target) target.classList.add('active');

      if (tab === 'favorites') renderFavoritesPage();
      if (tab === 'bookings') renderDashboardBookings();
    });
  });

  // Profile form
  const profileForm = document.getElementById('profileForm');
  if (profileForm) {
    const user = Storage.getUser();
    profileForm.querySelector('[name="name"]').value = user.name || '';
    profileForm.querySelector('[name="email"]').value = user.email || '';
    profileForm.querySelector('[name="phone"]').value = user.phone || '';

    profileForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = {
        name: profileForm.querySelector('[name="name"]').value,
        email: profileForm.querySelector('[name="email"]').value,
        phone: profileForm.querySelector('[name="phone"]').value
      };
      Storage.setUser(data);
      showToast('Profil yangilandi!', 'success');
      // Update sidebar
      const nameEl = document.querySelector('.dashboard-user h3');
      if (nameEl) nameEl.textContent = data.name;
    });
  }

  // Initial render
  renderDashboardBookings();
  renderFavoritesPage();
}

document.addEventListener('DOMContentLoaded', () => {
  updateFavCount();
  if (document.querySelector('.dashboard-layout')) {
    initDashboard();
  }
});
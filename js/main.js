/* ============================================
   TRAVELUZ - Main JavaScript
   ============================================ */

// Toast notification
function showToast(message, type = 'info') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  const icons = { success: 'check-circle', error: 'alert-circle', info: 'info' };
  toast.innerHTML = `
    <i data-lucide="${icons[type] || 'info'}" style="width:20px;height:20px;flex-shrink:0"></i>
    <span>${message}</span>
  `;
  container.appendChild(toast);
  if (typeof lucide !== 'undefined') lucide.createIcons();

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// Mobile menu
function initMobileMenu() {
  const toggle = document.querySelector('.mobile-toggle');
  const nav = document.querySelector('.nav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    nav.classList.toggle('active');
    const icon = toggle.querySelector('i');
    if (icon) {
      icon.setAttribute('data-lucide', nav.classList.contains('active') ? 'x' : 'menu');
      lucide.createIcons();
    }
  });

  // Close on link click
  nav.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('active');
      const icon = toggle.querySelector('i');
      if (icon) {
        icon.setAttribute('data-lucide', 'menu');
        lucide.createIcons();
      }
    });
  });
}

// Header scroll
function initHeaderScroll() {
  const header = document.querySelector('.header');
  if (!header) return;
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
  });
}

// Scroll to top
function initScrollTop() {
  const btn = document.querySelector('.scroll-top');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// FAQ accordion
function initFAQ() {
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const wasActive = item.classList.contains('active');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
      if (!wasActive) item.classList.add('active');
    });
  });
}

// Newsletter
function initNewsletter() {
  const form = document.getElementById('newsletterForm');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = form.querySelector('input[type="email"]').value;
    if (email) {
      showToast('Obuna bo\'ldingiz! Rahmat 🎉', 'success');
      form.reset();
    }
  });
}

// Contact form
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.querySelector('[name="name"]').value.trim();
    const email = form.querySelector('[name="email"]').value.trim();
    const message = form.querySelector('[name="message"]').value.trim();

    if (!name || !email || !message) {
      showToast('Barcha maydonlarni to\'ldiring', 'error');
      return;
    }
    showToast('Xabaringiz yuborildi! Tez orada javob beramiz.', 'success');
    form.reset();
  });
}

// Login modal
function initAuth() {
  const loginBtn = document.querySelectorAll('[data-action="login"]');
  const overlay = document.getElementById('loginModal');
  if (!overlay) return;

  loginBtn.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = loginForm.querySelector('[name="name"]').value || 'Foydalanuvchi';
      const email = loginForm.querySelector('[name="email"]').value;
      Storage.setUser({ name, email, phone: '' });
      showToast('Xush kelibsiz, ' + name + '!', 'success');
      closeModal('loginModal');
      // Update UI
      setTimeout(() => location.reload(), 1000);
    });
  }
}

// Hero search
function initHeroSearch() {
  const form = document.getElementById('heroSearch');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const dest = form.querySelector('[name="destination"]')?.value || '';
    const type = form.querySelector('[name="type"]')?.value || '';
    let url = 'destinations.html?';
    if (dest) url += 'q=' + encodeURIComponent(dest) + '&';
    if (type) url += 'type=' + encodeURIComponent(type);
    window.location.href = url;
  });
}

// Destination details page
function initDestinationDetails() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  if (!id) return;

  const dest = getDestinationById(id);
  if (!dest) return;

  // Update page content
  const hero = document.getElementById('detailHero');
  if (hero) hero.style.backgroundImage = `url('${dest.image}')`;

  const title = document.getElementById('detailTitle');
  if (title) title.textContent = dest.name;

  const location = document.getElementById('detailLocation');
  if (location) location.textContent = dest.region + ', ' + dest.country;

  const rating = document.getElementById('detailRating');
  if (rating) rating.textContent = dest.rating;

  const price = document.getElementById('detailPrice');
  if (price) price.textContent = formatPrice(dest.price);

  const desc = document.getElementById('detailDesc');
  if (desc) desc.innerHTML = `<p>${dest.fullDescription}</p><p>${dest.description}</p>`;

  const gallery = document.getElementById('detailGallery');
  if (gallery && dest.images) {
    gallery.innerHTML = dest.images.map(img => `<img src="${img}" alt="${dest.name}">`).join('');
  }

  const bookBtn = document.getElementById('detailBookBtn');
  if (bookBtn) bookBtn.href = `booking.html?destination=${dest.id}`;

  // Fav button
  const favBtn = document.getElementById('detailFavBtn');
  if (favBtn) {
    const isFav = Storage.isFavorite(dest.id);
    favBtn.classList.toggle('active', isFav);
    favBtn.addEventListener('click', () => {
      const now = Storage.toggleFavorite(dest.id);
      favBtn.classList.toggle('active', now);
      showToast(now ? 'Sevimlilarga qo\'shildi!' : 'Olib tashlandi', 'success');
      updateFavCount();
    });
  }

  Storage.addToHistory({ type: 'destination', id: dest.id, name: dest.name });
}

// Destinations page filters
function initDestinationsPage() {
  const container = document.getElementById('destinationsGrid');
  if (!container) return;

  // URL params
  const params = new URLSearchParams(window.location.search);
  const initialQuery = params.get('q') || '';
  const initialType = params.get('type') || 'all';

  const searchInput = document.getElementById('searchInput');
  const typeFilter = document.getElementById('typeFilter');
  const countryFilter = document.getElementById('countryFilter');
  const sortFilter = document.getElementById('sortFilter');

  if (searchInput && initialQuery) searchInput.value = initialQuery;
  if (typeFilter && initialType !== 'all') typeFilter.value = initialType;

  function applyFilters() {
    const options = {
      query: searchInput?.value || '',
      type: typeFilter?.value || 'all',
      country: countryFilter?.value || 'all',
      sort: sortFilter?.value || 'default'
    };
    const filtered = filterDestinations(options);
    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="empty-state" style="grid-column:1/-1">
          <i data-lucide="search-x" style="width:48px;height:48px"></i>
          <h3>Natija topilmadi</h3>
          <p>Boshqa qidiruv so'zini yoki filtrni sinab ko'ring</p>
        </div>
      `;
    } else {
      container.innerHTML = filtered.map(d => renderDestinationCard(d)).join('');
    }
    if (typeof lucide !== 'undefined') lucide.createIcons();
  }

  [searchInput, typeFilter, countryFilter, sortFilter].forEach(el => {
    if (el) {
      el.addEventListener('input', applyFilters);
      el.addEventListener('change', applyFilters);
    }
  });

  applyFilters();
}

// Hotels page filters
function initHotelsPage() {
  const container = document.getElementById('hotelsList');
  if (!container) return;

  const searchInput = document.getElementById('hotelSearch');
  const locationFilter = document.getElementById('hotelLocation');
  const typeFilter = document.getElementById('hotelType');
  const starsFilter = document.getElementById('hotelStars');
  const sortFilter = document.getElementById('hotelSort');

  function applyFilters() {
    const options = {
      query: searchInput?.value || '',
      location: locationFilter?.value || 'all',
      type: typeFilter?.value || 'all',
      stars: starsFilter?.value || 'all',
      sort: sortFilter?.value || 'default'
    };
    const filtered = filterHotels(options);
    renderHotelsList('hotelsList', filtered);
  }

  [searchInput, locationFilter, typeFilter, starsFilter, sortFilter].forEach(el => {
    if (el) {
      el.addEventListener('input', applyFilters);
      el.addEventListener('change', applyFilters);
    }
  });

  renderHotelsList('hotelsList');
}

// Set active nav link
function setActiveNav() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

// Smooth animate on scroll
function initAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.card, .feature-card, .package-card, .testimonial-card, .blog-card').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
  });
}

// Initialize everything
document.addEventListener('DOMContentLoaded', () => {
  // Icons
  if (typeof lucide !== 'undefined') lucide.createIcons();

  initMobileMenu();
  initHeaderScroll();
  initScrollTop();
  initFAQ();
  initNewsletter();
  initContactForm();
  initAuth();
  initHeroSearch();
  setActiveNav();

  // Page-specific
  initDestinationDetails();
  initDestinationsPage();
  initHotelsPage();

  // Home page destinations
  if (document.getElementById('popularDestinations')) {
    renderDestinationsGrid('popularDestinations', 'popular');
  }

  // Packages page
  if (document.getElementById('packagesGrid')) {
    renderPackagesGrid('packagesGrid');
  }

  // Animations
  setTimeout(initAnimations, 100);

  // Min date for date inputs
  document.querySelectorAll('input[type="date"]').forEach(input => {
    const today = new Date().toISOString().split('T')[0];
    input.setAttribute('min', today);
  });
});

// Global close modal
window.closeModal = function(id) {
  const overlay = document.getElementById(id);
  if (overlay) {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }
};

// Close modal on overlay click
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal-overlay')) {
    e.target.classList.remove('active');
    document.body.style.overflow = '';
  }
});

// Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.active').forEach(m => {
      m.classList.remove('active');
    });
    document.body.style.overflow = '';
  }
});
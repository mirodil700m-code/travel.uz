/* ============================================
   TRAVELUZ - Booking System
   ============================================ */

function initBookingForm() {
  const form = document.getElementById('bookingForm');
  if (!form) return;

  // Pre-fill from URL params
  const params = new URLSearchParams(window.location.search);
  const destId = params.get('destination');
  const hotelId = params.get('hotel');
  const packageId = params.get('package');

  if (destId) {
    const dest = getDestinationById(destId);
    if (dest) {
      const destSelect = form.querySelector('[name="destination"]');
      if (destSelect) destSelect.value = dest.name;
      updateSummary({ destination: dest.name, price: dest.price });
    }
  }

  if (hotelId) {
    const hotel = getHotelById(hotelId);
    if (hotel) {
      const destSelect = form.querySelector('[name="destination"]');
      if (destSelect) destSelect.value = hotel.location;
      updateSummary({ destination: hotel.name, price: hotel.price, type: 'hotel' });
    }
  }

  if (packageId) {
    const pkg = getPackageById(packageId);
    if (pkg) {
      const destSelect = form.querySelector('[name="destination"]');
      if (destSelect) destSelect.value = pkg.destinations[0];
      updateSummary({ destination: pkg.name + ' paketi', price: pkg.price, type: 'package' });
    }
  }

  form.addEventListener('submit', handleBookingSubmit);

  // Live update summary
  form.querySelectorAll('input, select').forEach(el => {
    el.addEventListener('change', () => updateSummaryFromForm(form));
    el.addEventListener('input', () => updateSummaryFromForm(form));
  });
}

function updateSummaryFromForm(form) {
  const data = {
    destination: form.querySelector('[name="destination"]')?.value || '—',
    date: form.querySelector('[name="date"]')?.value || '—',
    travelers: form.querySelector('[name="travelers"]')?.value || '1',
    price: parseInt(form.dataset.basePrice) || 0
  };
  updateSummary(data);
}

function updateSummary(data) {
  const summaryDest = document.getElementById('summaryDest');
  const summaryDate = document.getElementById('summaryDate');
  const summaryTravelers = document.getElementById('summaryTravelers');
  const summaryPrice = document.getElementById('summaryPrice');
  const summaryTotal = document.getElementById('summaryTotal');
  const form = document.getElementById('bookingForm');

  if (data.price && form) form.dataset.basePrice = data.price;

  const travelers = parseInt(data.travelers) || 1;
  const basePrice = data.price || parseInt(form?.dataset.basePrice) || 0;
  const total = basePrice * travelers;

  if (summaryDest) summaryDest.textContent = data.destination || '—';
  if (summaryDate) summaryDate.textContent = data.date ? formatDate(data.date) : '—';
  if (summaryTravelers) summaryTravelers.textContent = travelers + ' kishi';
  if (summaryPrice) summaryPrice.textContent = basePrice ? formatPrice(basePrice) : '—';
  if (summaryTotal) summaryTotal.textContent = total ? formatPrice(total) : '—';
}

function formatDate(dateStr) {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  return d.toLocaleDateString('uz-UZ', { year: 'numeric', month: 'long', day: 'numeric' });
}

function validateBookingForm(form) {
  let valid = true;
  const fields = ['name', 'phone', 'destination', 'date', 'travelers'];

  fields.forEach(name => {
    const field = form.querySelector(`[name="${name}"]`);
    const group = field?.closest('.form-group');
    if (!field || !group) return;

    group.classList.remove('has-error');
    const value = field.value.trim();

    if (!value) {
      group.classList.add('has-error');
      const err = group.querySelector('.error');
      if (err) err.textContent = 'Bu maydon to\'ldirilishi shart';
      valid = false;
    } else if (name === 'phone' && !/^[\+]?[0-9\s\-\(\)]{9,15}$/.test(value)) {
      group.classList.add('has-error');
      const err = group.querySelector('.error');
      if (err) err.textContent = 'Telefon raqami noto\'g\'ri';
      valid = false;
    } else if (name === 'name' && value.length < 2) {
      group.classList.add('has-error');
      const err = group.querySelector('.error');
      if (err) err.textContent = 'Ism kamida 2 belgidan iborat bo\'lishi kerak';
      valid = false;
    }
  });

  return valid;
}

function handleBookingSubmit(e) {
  e.preventDefault();
  const form = e.target;

  if (!validateBookingForm(form)) {
    showToast('Iltimos, barcha maydonlarni to\'g\'ri to\'ldiring', 'error');
    return;
  }

  const formData = new FormData(form);
  const booking = {
    name: formData.get('name'),
    phone: formData.get('phone'),
    destination: formData.get('destination'),
    date: formData.get('date'),
    travelers: parseInt(formData.get('travelers')),
    note: formData.get('note') || '',
    price: parseInt(form.dataset.basePrice) || 0,
    total: (parseInt(form.dataset.basePrice) || 0) * parseInt(formData.get('travelers'))
  };

  const saved = Storage.addBooking(booking);

  // Show success modal
  showBookingSuccess(saved);
  form.reset();
}

function showBookingSuccess(booking) {
  const overlay = document.getElementById('successModal');
  if (!overlay) {
    showToast('Buyurtma muvaffaqiyatli yuborildi! (Demo rejim)', 'success');
    return;
  }

  const details = document.getElementById('successDetails');
  if (details) {
    details.innerHTML = `
      <p><strong>Buyurtma raqami:</strong> ${booking.id}</p>
      <p><strong>Ism:</strong> ${booking.name}</p>
      <p><strong>Yo'nalish:</strong> ${booking.destination}</p>
      <p><strong>Sana:</strong> ${formatDate(booking.date)}</p>
      <p><strong>Sayohatchilar:</strong> ${booking.travelers} kishi</p>
      <p style="margin-top:12px;padding:12px;background:rgba(233,196,106,0.15);border-radius:8px;font-size:0.9rem">
        ⚠️ Bu demo rejim. Haqiqiy bron yoki to'lov amalga oshirilmaydi.
      </p>
    `;
  }

  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal(id) {
  const overlay = document.getElementById(id);
  if (overlay) {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// Planner logic
function initPlanner() {
  const form = document.getElementById('plannerForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const dest = form.querySelector('[name="destination"]').value;
    const budget = form.querySelector('[name="budget"]').value;
    const type = form.querySelector('[name="type"]').value;
    const travelers = form.querySelector('[name="travelers"]').value;

    const results = document.getElementById('plannerResults');
    if (!results) return;

    // Simple matching
    let matched = Destinations.filter(d => {
      let match = true;
      if (dest && dest !== 'all') match = match && d.name === dest;
      if (type && type !== 'all') match = match && d.type === type;
      if (budget === 'low') match = match && d.price < 500000;
      else if (budget === 'medium') match = match && d.price >= 500000 && d.price < 2000000;
      else if (budget === 'high') match = match && d.price >= 2000000;
      return match;
    });

    if (matched.length === 0) matched = Destinations.slice(0, 3);

    results.innerHTML = `
      <h3 style="margin-bottom:20px">Sizga mos takliflar (${matched.length})</h3>
      <div class="cards-grid">
        ${matched.slice(0, 6).map(d => renderDestinationCard(d)).join('')}
      </div>
    `;
    results.classList.remove('hidden');
    if (typeof lucide !== 'undefined') lucide.createIcons();
    results.scrollIntoView({ behavior: 'smooth' });
  });
}

// Init on page load
document.addEventListener('DOMContentLoaded', () => {
  initBookingForm();
  initPlanner();
});
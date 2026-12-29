/* ============================================
   TRAVELUZ - LocalStorage Manager
   ============================================ */

const Storage = {
  // Keys
  KEYS: {
    FAVORITES: 'traveluz_favorites',
    BOOKINGS: 'traveluz_bookings',
    USER: 'traveluz_user',
    HOTEL_FAVS: 'traveluz_hotel_favs',
    HISTORY: 'traveluz_history'
  },

  // Generic get
  get(key) {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : null;
    } catch (e) {
      console.error('Storage get error:', e);
      return null;
    }
  },

  // Generic set
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      console.error('Storage set error:', e);
      return false;
    }
  },

  // Remove
  remove(key) {
    localStorage.removeItem(key);
  },

  // Favorites (destinations)
  getFavorites() {
    return this.get(this.KEYS.FAVORITES) || [];
  },

  addFavorite(id) {
    const favs = this.getFavorites();
    if (!favs.includes(id)) {
      favs.push(id);
      this.set(this.KEYS.FAVORITES, favs);
    }
    return favs;
  },

  removeFavorite(id) {
    let favs = this.getFavorites();
    favs = favs.filter(f => f !== id);
    this.set(this.KEYS.FAVORITES, favs);
    return favs;
  },

  isFavorite(id) {
    return this.getFavorites().includes(id);
  },

  toggleFavorite(id) {
    if (this.isFavorite(id)) {
      this.removeFavorite(id);
      return false;
    } else {
      this.addFavorite(id);
      return true;
    }
  },

  // Hotel favorites
  getHotelFavs() {
    return this.get(this.KEYS.HOTEL_FAVS) || [];
  },

  toggleHotelFav(id) {
    let favs = this.getHotelFavs();
    const idx = favs.indexOf(id);
    if (idx > -1) {
      favs.splice(idx, 1);
      this.set(this.KEYS.HOTEL_FAVS, favs);
      return false;
    } else {
      favs.push(id);
      this.set(this.KEYS.HOTEL_FAVS, favs);
      return true;
    }
  },

  isHotelFav(id) {
    return this.getHotelFavs().includes(id);
  },

  // Bookings
  getBookings() {
    return this.get(this.KEYS.BOOKINGS) || [];
  },

  addBooking(booking) {
    const bookings = this.getBookings();
    booking.id = 'BK' + Date.now();
    booking.createdAt = new Date().toISOString();
    booking.status = 'pending';
    bookings.unshift(booking);
    this.set(this.KEYS.BOOKINGS, bookings);
    return booking;
  },

  getBooking(id) {
    return this.getBookings().find(b => b.id === id);
  },

  // User
  getUser() {
    return this.get(this.KEYS.USER) || {
      name: 'Mehmon',
      email: '',
      phone: '',
      avatar: null
    };
  },

  setUser(user) {
    this.set(this.KEYS.USER, user);
  },

  // History
  getHistory() {
    return this.get(this.KEYS.HISTORY) || [];
  },

  addToHistory(item) {
    const history = this.getHistory();
    history.unshift({
      ...item,
      viewedAt: new Date().toISOString()
    });
    // Keep last 20
    if (history.length > 20) history.pop();
    this.set(this.KEYS.HISTORY, history);
  }
};

// Export for modules (if needed)
if (typeof module !== 'undefined') {
  module.exports = Storage;
}
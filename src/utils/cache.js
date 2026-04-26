// Terminal.bio — Session storage cache wrapper

export const cache = {
  get(key) {
    try {
      const value = sessionStorage.getItem(key);
      return value ? JSON.parse(value) : null;
    } catch (error) {
      console.warn('Cache get error:', error);
      return null;
    }
  },

  set(key, value) {
    try {
      sessionStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.warn('Cache set error:', error);
      return false;
    }
  },

  has(key) {
    return sessionStorage.getItem(key) !== null;
  },

  clear() {
    sessionStorage.clear();
  }
};

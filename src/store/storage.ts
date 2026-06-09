export const storage = {
  get: <T>(key: string, isSession = false): T | null => {
    const store = isSession ? sessionStorage : localStorage;
    const val = store.getItem(key);
    try {
      return val ? JSON.parse(val) : null;
    } catch {
      return null;
    }
  },
  set: <T>(key: string, value: T, isSession = false) => {
    const store = isSession ? sessionStorage : localStorage;
    store.setItem(key, JSON.stringify(value));
  },
  remove: (key: string, isSession = false) => {
    const store = isSession ? sessionStorage : localStorage;
    store.removeItem(key);
  }
};

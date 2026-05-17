export function loadFromStorage(key, fallback) {
  try {
    if (typeof window === 'undefined') {
      return fallback;
    }

    const value = window.localStorage.getItem(key);
    if (!value) {
      return fallback;
    }

    const parsedValue = JSON.parse(value);
    if (
      parsedValue &&
      typeof parsedValue === 'object' &&
      'expiresAt' in parsedValue &&
      'value' in parsedValue
    ) {
      if (Date.now() > parsedValue.expiresAt) {
        window.localStorage.removeItem(key);
        return fallback;
      }

      return parsedValue.value;
    }

    return parsedValue;
  } catch (error) {
    return fallback;
  }
}

export function saveToStorage(key, value, options = {}) {
  try {
    if (typeof window === 'undefined') {
      return;
    }

    const payload = options.ttlMs
      ? {
          value,
          expiresAt: Date.now() + options.ttlMs,
        }
      : value;

    window.localStorage.setItem(key, JSON.stringify(payload));
  } catch (error) {
    // Ignore storage failures so checkout still works in private mode.
  }
}

const FAVORITES_KEY = 'favorites';

export const getFavorites = (): number[] => {
  const stored = localStorage.getItem(FAVORITES_KEY);
  return stored ? JSON.parse(stored) : [];
};

export const isFavorite = (id: number): boolean => {
  return getFavorites().includes(id);
};

export const addFavorite = (id: number): void => {
  const updated = [...getFavorites(), id];
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
};

export const removeFavorite = (id: number): void => {
  const updated = getFavorites().filter((favId) => favId !== id);
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
};

export const toggleFavorite = (id: number): void => {
  isFavorite(id) ? removeFavorite(id) : addFavorite(id);
};

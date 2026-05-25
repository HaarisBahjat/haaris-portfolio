const getApiBaseUrl = () => {
  return import.meta.env.VITE_API_URL || '';
};

export const apiUrl = (path) => `${getApiBaseUrl()}${path}`;
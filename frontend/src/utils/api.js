const API_URL = 'http://localhost:5000/api';

export const apiRequest = async (endpoint, options = {}) => {
  const token = localStorage.getItem('myWeddsToken');
  const isFormData = options.body instanceof FormData;

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      ...(!isFormData && {
        'Content-Type': 'application/json'
      }),
      ...options.headers,
      ...(token && {
        Authorization: `Bearer ${token}`
      })
    }
  });

  const data = await response.json();

  if (response.status === 401 && token) {
    localStorage.removeItem('myWeddsToken');
    localStorage.removeItem('myWeddsUser');

    window.location.href = '/login';

    throw new Error('Your session has expired. Please log in again.');
  }

  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong');
  }

  return data;
};
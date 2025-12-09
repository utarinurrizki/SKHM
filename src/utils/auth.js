// Authentication utility functions

export const saveAuthData = (data) => {
  localStorage.setItem('auth', JSON.stringify(data));
  // Trigger storage event for other components
  window.dispatchEvent(new Event('storage'));
};

export const getAuthData = () => {
  try {
    const data = localStorage.getItem('auth');
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Error parsing auth data:', error);
    return null;
  }
};

export const logout = (navigate) => {
  localStorage.removeItem('auth');
  window.dispatchEvent(new Event('storage'));
  if (navigate) {
    navigate('/login');
  } else {
    window.location.href = '/login';
  }
};

export const isAuthenticated = () => {
  const auth = getAuthData();
  return auth && auth.token;
};

export const getToken = () => {
  const auth = getAuthData();
  return auth?.token || null;
};

export const getUser = () => {
  const auth = getAuthData();
  return auth?.user || null;
};

export const getUserRole = () => {
  const auth = getAuthData();
  return auth?.user?.role || auth?.role || null;
};

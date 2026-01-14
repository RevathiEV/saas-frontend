export const login = () => {
  localStorage.setItem("token", "fake-token");
};

export const signup = () => {
  localStorage.setItem("token", "fake-token");
};

export const logout = () => {
  localStorage.removeItem("token");
};

export const isAuthenticated = () => {
  if (typeof window === "undefined") return false;
  return !!localStorage.getItem("token");
};

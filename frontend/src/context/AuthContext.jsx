import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

// Create the context
const AuthContext = createContext();

// Create the provider component
const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState({
    token: localStorage.getItem('token'),
    user: null,
    isAuthenticated: false,
    loading: true,
  });

  // Function to load user data if a token exists
  const loadUser = async () => {
    if (localStorage.token) {
      // Set the default header for all axios requests
      axios.defaults.headers.common['x-auth-token'] = localStorage.token;
      try {
        // We will create this backend route later
        // For now, let's just decode the user from the token
        // In a real app, you would fetch user data from an endpoint
        const user = JSON.parse(localStorage.getItem('user'));
        setAuth({
          token: localStorage.token,
          isAuthenticated: true,
          loading: false,
          user: user,
        });
      } catch (err) {
        logout();
      }
    } else {
      setAuth(prevState => ({ ...prevState, loading: false }));
    }
  };

  useEffect(() => {
    loadUser();
  }, []);

  // Login function
  const login = (userData) => {
    localStorage.setItem('token', userData.token);
    localStorage.setItem('user', JSON.stringify(userData.user));
    axios.defaults.headers.common['x-auth-token'] = userData.token;
    setAuth({
      ...userData,
      isAuthenticated: true,
      loading: false,
    });
  };

  // Logout function
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    delete axios.defaults.headers.common['x-auth-token'];
    setAuth({
      token: null,
      user: null,
      isAuthenticated: false,
      loading: false,
    });
  };

  return (
    <AuthContext.Provider value={{ ...auth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export { AuthProvider, AuthContext };
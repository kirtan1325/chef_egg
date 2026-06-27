import React, { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Set Auth headers for Axios on startup
  useEffect(() => {
    const storedUser = localStorage.getItem('chefEggUser');
    if (storedUser) {
      const parsed = JSON.parse(storedUser);
      setUser(parsed);
      axios.defaults.headers.common['Authorization'] = `Bearer ${parsed.token}`;
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      const { data } = await axios.post('/api/auth/login', { email, password });
      setUser(data);
      localStorage.setItem('chefEggUser', JSON.stringify(data));
      axios.defaults.headers.common['Authorization'] = `Bearer ${data.token}`;
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Login failed'
      };
    }
  };

  const register = async (name, email, password, phone, role) => {
    try {
      const { data } = await axios.post('/api/auth/register', { name, email, password, phone, role });
      setUser(data);
      localStorage.setItem('chefEggUser', JSON.stringify(data));
      axios.defaults.headers.common['Authorization'] = `Bearer ${data.token}`;
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Registration failed'
      };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('chefEggUser');
    delete axios.defaults.headers.common['Authorization'];
  };

  const addAddress = async (addressData) => {
    try {
      const { data } = await axios.post('/api/auth/profile/address', addressData);
      const updatedUser = { ...user, addresses: data };
      setUser(updatedUser);
      localStorage.setItem('chefEggUser', JSON.stringify(updatedUser));
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to add address'
      };
    }
  };

  const removeAddress = async (addressId) => {
    try {
      const { data } = await axios.delete(`/api/auth/profile/address/${addressId}`);
      const updatedUser = { ...user, addresses: data };
      setUser(updatedUser);
      localStorage.setItem('chefEggUser', JSON.stringify(updatedUser));
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to delete address'
      };
    }
  };

  const refreshProfile = async () => {
    try {
      const { data } = await axios.get('/api/auth/profile');
      const updatedUser = { ...user, ...data };
      setUser(updatedUser);
      localStorage.setItem('chefEggUser', JSON.stringify(updatedUser));
    } catch (error) {
      console.error('Error refreshing profile:', error);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        addAddress,
        removeAddress,
        refreshProfile
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

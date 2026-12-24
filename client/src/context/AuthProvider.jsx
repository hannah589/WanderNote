
import { useState, useEffect } from 'react';
import axios from 'axios';
import setAuthToken from '../utils/setAuthToken';
import { AuthContext } from './AuthContext';

const baseURL = `${import.meta.env.VITE_API_URL}/auth`;

export function AuthProvider({ children }) {

  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check existing token on app load
  useEffect(() => {

    async function loadUser() {

      const storedToken = localStorage.getItem('token');

      if (!storedToken) {
        setIsLoading(false);
        return;
      }

      try {
        // Set token in Axios headers
        setAuthToken(storedToken);
        setToken(storedToken);

        // Get logged-in user
        const res = await axios.get(baseURL);

        setUser(res.data);

      } catch (err) {
        console.log('Error loading user:', err);

        localStorage.removeItem('token');
        setAuthToken(null);
        setToken(null);
        setUser(null);

      } finally {
        setIsLoading(false);
      }
    }

    loadUser();

  }, []);

  // Login
  async function login({ email, password }) {

    try {
      // Send login request
      const res = await axios.post(`${baseURL}/login`, {
        email,
        password
      });

      const newToken = res.data.token;

      // Store token
      localStorage.setItem('token', newToken);
      setAuthToken(newToken);
      setToken(newToken);

      // Get logged-in user
      const userRes = await axios.get(baseURL);

      setUser(userRes.data);

      return userRes.data;

    } catch (err) {
      console.log('Error logging in:', err);

      localStorage.removeItem('token');
      setAuthToken(null);
      setToken(null);
      setUser(null);

      throw err;
    }
  }

  // Register
  async function register(newUserData) {

    try {
      // Send registration request
      const res = await axios.post(`${baseURL}/register`, newUserData);

      const newToken = res.data.token;

      // Store token
      localStorage.setItem('token', newToken);
      setAuthToken(newToken);
      setToken(newToken);

      // Get registered user
      const userRes = await axios.get(baseURL);

      setUser(userRes.data);

      return userRes.data;

    } catch (err) {
      console.log('Error registering:', err);

      localStorage.removeItem('token');
      setAuthToken(null);
      setToken(null);
      setUser(null);

      throw err;
    }
  }

  // Logout
  function logout() {
    localStorage.removeItem('token');
    setAuthToken(null);
    setToken(null);
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{
      user,
      token,
      isAuth: !!user,
      isAdmin: user?.isAdmin === true,
      login,
      register,
      logout,
    }}>
      {children}
    </AuthContext.Provider>
  );
}
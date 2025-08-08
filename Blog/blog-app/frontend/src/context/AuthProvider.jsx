// context/AuthProvider.jsx

import axios from "axios";
import { createContext, useContext, useEffect, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [blogs, setBlogs] = useState([]);
  const [profile, setProfile] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Fetch user profile
  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem("jwt");
      if (!token) return;

      const { data } = await axios.get(
        "http://localhost:4001/api/users/my-profile",
        {
          withCredentials: true,
          headers: { "Content-Type": "application/json" },
        }
      );

      setProfile(data.user);
      setIsAuthenticated(true);
    } catch (error) {
      console.error(
        "Error fetching profile:",
        error?.response?.data?.message || error.message
      );
      setIsAuthenticated(false);
      setProfile(null);
    }
  };

  // Fetch all blogs
  const fetchBlogs = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:4001/api/blogs/all-blogs",
        {
          withCredentials: true,
        }
      );
      setBlogs(data.blogs || []);
    } catch (error) {
      console.error(
        "Error fetching blogs:",
        error?.response?.data?.message || error.message
      );
      setBlogs([]);
    }
  };

  useEffect(() => {
    fetchProfile();
    fetchBlogs();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        blogs,
        setBlogs,
        profile,
        setProfile,
        isAuthenticated,
        setIsAuthenticated,
        fetchProfile, // 👈 Bonus: you can now manually refresh the profile from any component
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook
export const useAuth = () => useContext(AuthContext);

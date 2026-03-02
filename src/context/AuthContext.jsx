import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("activeUser");
    return savedUser ? JSON.parse(savedUser) : null;
  });




  const [registeredUser, setRegisteredUser] = useState(null);

  const signup = (userData) => {
    setRegisteredUser(userData);
    console.log("Registration successful for:", userData.email);
  };

  const login = (email, password) => {
    if (
      registeredUser &&
      registeredUser.email === email &&
      registeredUser.password === password
    ) {
      const loggedInUser = {
        email: registeredUser.email,
        id: Date.now(),
        joinDate: new Date().toLocaleDateString(),
      };
      setUser(loggedInUser);
      return { success: true };
    } else {
      return { success: false, message: "Invalid credentials or user not found." };
    }
  };
  const logout = () => {
    setUser(null);
    console.log("User logged out");
  };

  const value = {
    user,
    registeredUser,
    signup,
    login,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
};
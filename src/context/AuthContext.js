import React, { createContext, useState } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // 🧠 DATA MODEL
  // [{ email, password, expenses: [] }]
  const [users, setUsers] = useState([]);
  const [user, setUser] = useState(null);

  return (
    <AuthContext.Provider value={{ users, setUsers, user, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};

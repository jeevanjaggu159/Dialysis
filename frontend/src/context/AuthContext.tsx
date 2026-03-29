import React, { createContext, useContext, useState, useEffect } from 'react';

interface Nurse {
  _id: string;
  name: string;
  email: string;
  token: string;
}

interface AuthContextType {
  nurse: Nurse | null;
  login: (nurseData: Nurse) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({
  nurse: null,
  login: () => {},
  logout: () => {},
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [nurse, setNurse] = useState<Nurse | null>(null);

  useEffect(() => {
    const storedNurse = localStorage.getItem('nurseInfo');
    if (storedNurse) {
      setNurse(JSON.parse(storedNurse));
    }
  }, []);

  const login = (nurseData: Nurse) => {
    setNurse(nurseData);
    localStorage.setItem('nurseInfo', JSON.stringify(nurseData));
  };

  const logout = () => {
    setNurse(null);
    localStorage.removeItem('nurseInfo');
  };

  return (
    <AuthContext.Provider value={{ nurse, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

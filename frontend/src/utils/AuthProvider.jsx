import { useState, createContext } from 'react'

const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem('accessToken')
  );

  const [isAdmin, setIsAdmin] = useState(
    localStorage.getItem("adminUser") !== null
  );

  const loginAdmin = (email) => {
    localStorage.setItem("adminUser", email);
    setIsLoggedIn(true);
    setIsAdmin(true);
  };

  const logoutAdmin = () => {
    localStorage.removeItem("adminUser");
    setIsLoggedIn(false);
    setIsAdmin(false);
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, isAdmin, loginAdmin, logoutAdmin, setIsLoggedIn, setIsAdmin }}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider
export { AuthContext };
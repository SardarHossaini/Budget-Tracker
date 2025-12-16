import { createContext, useState, type ReactNode } from "react";

interface User{
  id: string,
  token:string
}
interface ContextType {
  user: string | null;
  login: (user: string) => void;
  logout: () => void;
}

export const AuthContext = createContext({} as ContextType);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const userInfo = localStorage.getItem("userInfo");
  const [user, setUser] = useState(userInfo);
  const login = (user: User) => {
    setUser(user);
  };
  const logout = () => {
    localStorage.removeItem("userInfo");
    setUser(null);
  };
  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

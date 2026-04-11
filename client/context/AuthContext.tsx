import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  id: string;
  email: string;
  name: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  signIn: (email: string, password: string) => void;
  signUp: (name: string, email: string, password: string) => void;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  // Load user from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('volunteerUser');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const signUp = (name: string, email: string, password: string) => {
    // In a real app, this would call an API
    const newUser: User = {
      id: Date.now().toString(),
      email,
      name,
    };
    setUser(newUser);
    localStorage.setItem('volunteerUser', JSON.stringify(newUser));
  };

  const signIn = (email: string, password: string) => {
    // In a real app, this would validate against a backend
    // For demo purposes, we'll just create a user from the email
    const newUser: User = {
      id: Date.now().toString(),
      email,
      name: email.split('@')[0],
    };
    setUser(newUser);
    localStorage.setItem('volunteerUser', JSON.stringify(newUser));
  };

  const signOut = () => {
    setUser(null);
    localStorage.removeItem('volunteerUser');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        signIn,
        signUp,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

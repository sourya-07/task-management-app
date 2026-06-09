import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { AuthState } from '../types';
import { storage } from '../storage';

interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  clearError: () => void;
  error: string | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [authState, setAuthState] = useState<AuthState>({
    token: null,
    isAuthenticated: false,
    email: null,
    loading: true,
  });
  const [error, setError] = useState<string | null>(null);

  // Check login state on initial mount
  useEffect(() => {
    const bootstrapAsync = async () => {
      try {
        const { token, email } = await storage.getAuth();
        if (token && email) {
          setAuthState({
            token,
            isAuthenticated: true,
            email,
            loading: false,
          });
        } else {
          setAuthState(prev => ({ ...prev, loading: false }));
        }
      } catch (e) {
        setAuthState(prev => ({ ...prev, loading: false }));
      }
    };

    bootstrapAsync();
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    setError(null);
    setAuthState(prev => ({ ...prev, loading: true }));

    // Simulate 500ms network latency
    await new Promise(resolve => setTimeout(resolve, 500));

    // Basic Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setAuthState(prev => ({ ...prev, loading: false }));
      setError('Please enter a valid email address.');
      throw new Error('Invalid email format');
    }

    if (password.length < 6) {
      setAuthState(prev => ({ ...prev, loading: false }));
      setError('Password must be at least 6 characters.');
      throw new Error('Password too short');
    }

    try {
      const mockToken = `token_${Date.now()}`;
      await storage.saveAuth(mockToken, email);
      setAuthState({
        token: mockToken,
        isAuthenticated: true,
        email,
        loading: false,
      });
    } catch (e) {
      setAuthState(prev => ({ ...prev, loading: false }));
      setError('Failed to securely save login session.');
      throw e;
    }
  }, []);

  const signup = useCallback(async (name: string, email: string, password: string) => {
    setError(null);
    setAuthState(prev => ({ ...prev, loading: true }));

    // Simulate 500ms network latency
    await new Promise(resolve => setTimeout(resolve, 500));

    // Basic Validation
    if (!name.trim()) {
      setAuthState(prev => ({ ...prev, loading: false }));
      setError('Name is required.');
      throw new Error('Name is required');
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setAuthState(prev => ({ ...prev, loading: false }));
      setError('Please enter a valid email address.');
      throw new Error('Invalid email format');
    }

    if (password.length < 6) {
      setAuthState(prev => ({ ...prev, loading: false }));
      setError('Password must be at least 6 characters.');
      throw new Error('Password too short');
    }

    try {
      const mockToken = `token_${Date.now()}`;
      await storage.saveAuth(mockToken, email);
      setAuthState({
        token: mockToken,
        isAuthenticated: true,
        email,
        loading: false,
      });
    } catch (e) {
      setAuthState(prev => ({ ...prev, loading: false }));
      setError('Failed to securely save login session.');
      throw e;
    }
  }, []);

  const logout = useCallback(async () => {
    setError(null);
    setAuthState(prev => ({ ...prev, loading: true }));
    try {
      await storage.clearAuth();
      setAuthState({
        token: null,
        isAuthenticated: false,
        email: null,
        loading: false,
      });
    } catch (e) {
      setAuthState(prev => ({ ...prev, loading: false }));
      setError('Failed to clear login session.');
      throw e;
    }
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        ...authState,
        login,
        signup,
        logout,
        clearError,
        error,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

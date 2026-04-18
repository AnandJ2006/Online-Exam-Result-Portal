import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState([]);

  // Load user from localStorage and users from file on mount
  useEffect(() => {
    const loadData = async () => {
      try {
        // Load users from text file
        const response = await fetch('/data/users.txt');
        if (response.ok) {
          const text = await response.text();
          const userLines = text.trim().split('\n').filter(line => line.trim());
          const parsedUsers = userLines.map(line => {
            const [email, password, role] = line.split(',');
            return { email: email.trim(), password: password.trim(), role: role.trim() };
          });
          setUsers(parsedUsers);
        }
      } catch (error) {
        console.error('Error loading users:', error);
      }

      // Load user from localStorage
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
      setLoading(false);
    };
    loadData();
  }, []);

  const login = async (email, password, role) => {
    try {
      // Find user in the loaded users list
      const foundUser = users.find(u => u.email === email.trim() && u.password === password && u.role === role);

      if (foundUser) {
        const loginData = {
          email: foundUser.email,
          role: foundUser.role,
          name: foundUser.email.split('@')[0] // Use email prefix as name
        };
        setUser(loginData);
        localStorage.setItem('user', JSON.stringify(loginData));
        return true;
      } else {
        return false;
      }
    } catch (error) {
      console.error('Login error:', error);
      return false;
    }
  };

  const logout = async () => {
    try {
      setUser(null);
      localStorage.removeItem('user');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const resetPassword = async (email) => {
    // Password reset not implemented for local auth
    return false;
  };

  // Local storage functions for results
  const addResult = async (resultData) => {
    try {
      const results = JSON.parse(localStorage.getItem('results') || '[]');
      const newResult = { id: Date.now().toString(), ...resultData };
      results.push(newResult);
      localStorage.setItem('results', JSON.stringify(results));
      return newResult;
    } catch (error) {
      console.error('Add result error:', error);
      throw error;
    }
  };

  const updateResult = async (id, resultData) => {
    try {
      const results = JSON.parse(localStorage.getItem('results') || '[]');
      const index = results.findIndex(r => r.id === id);
      if (index !== -1) {
        results[index] = { ...results[index], ...resultData };
        localStorage.setItem('results', JSON.stringify(results));
      }
    } catch (error) {
      console.error('Update result error:', error);
      throw error;
    }
  };

  const deleteResult = async (id) => {
    try {
      const results = JSON.parse(localStorage.getItem('results') || '[]');
      const filteredResults = results.filter(r => r.id !== id);
      localStorage.setItem('results', JSON.stringify(filteredResults));
    } catch (error) {
      console.error('Delete result error:', error);
      throw error;
    }
  };

  const getStudentResults = async (studentEmail) => {
    try {
      const results = JSON.parse(localStorage.getItem('results') || '[]');
      // Match by student name (email prefix) or studentId
      const studentName = studentEmail.split('@')[0];
      return results.filter(r => r.studentName === studentName || r.studentId === studentEmail);
    } catch (error) {
      console.error('Get student results error:', error);
      return [];
    }
  };

  const getAllResults = async () => {
    try {
      return JSON.parse(localStorage.getItem('results') || '[]');
    } catch (error) {
      console.error('Get all results error:', error);
      return [];
    }
  };

  return (
    <AuthContext.Provider value={{
      user,
      loading,
      login,
      logout,
      resetPassword,
      addResult,
      updateResult,
      deleteResult,
      getStudentResults,
      getAllResults
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
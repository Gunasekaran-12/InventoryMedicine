import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
    return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);

    // Load user from localStorage on mount
    useEffect(() => {
        const stored = localStorage.getItem('medistock_user');
        if (stored) {
            try {
                setUser(JSON.parse(stored));
            } catch {
                localStorage.removeItem('medistock_user');
            }
        }
    }, []);

    // Simulated user database in localStorage
    const getUsers = () => {
        try {
            return JSON.parse(localStorage.getItem('medistock_users') || '[]');
        } catch {
            return [];
        }
    };

    const saveUsers = (users) => {
        localStorage.setItem('medistock_users', JSON.stringify(users));
    };

    const register = (name, email, password) => {
        const users = getUsers();
        const exists = users.find(u => u.email === email);
        if (exists) {
            return { success: false, message: 'An account with this email already exists.' };
        }
        const newUser = { id: Date.now().toString(), name, email, password };
        saveUsers([...users, newUser]);
        const sessionUser = { id: newUser.id, name: newUser.name, email: newUser.email };
        setUser(sessionUser);
        localStorage.setItem('medistock_user', JSON.stringify(sessionUser));
        return { success: true };
    };

    const login = (email, password) => {
        const users = getUsers();
        // Also allow legacy hardcoded user
        const allUsers = [...users, { id: '0', name: 'Guna', email: 'Guna', password: 'Guna123?' }];
        const found = allUsers.find(u => u.email === email && u.password === password);
        if (found) {
            const sessionUser = { id: found.id, name: found.name, email: found.email };
            setUser(sessionUser);
            localStorage.setItem('medistock_user', JSON.stringify(sessionUser));
            return { success: true };
        }
        return { success: false, message: 'Invalid email or password.' };
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('medistock_user');
    };

    const isAuthenticated = !!user;

    return (
        <AuthContext.Provider value={{ user, login, register, logout, isAuthenticated }}>
            {children}
        </AuthContext.Provider>
    );
};

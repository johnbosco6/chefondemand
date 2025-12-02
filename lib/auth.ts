// Mock authentication utilities
// In production, this would connect to a backend API

export interface User {
    id: string;
    name: string;
    email: string;
    phone?: string;
    avatar?: string;
    createdAt: string;
}

export interface AuthResponse {
    success: boolean;
    user?: User;
    error?: string;
}

// Mock user storage
const USERS_KEY = 'cod_users';
const SESSION_KEY = 'cod_session';

export const authService = {
    // Sign up new user
    signup: async (name: string, email: string, password: string, phone?: string): Promise<AuthResponse> => {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 500));

        const users = getStoredUsers();

        // Check if user already exists
        if (users.find(u => u.email === email)) {
            return { success: false, error: 'Email already registered' };
        }

        const newUser: User = {
            id: `user_${Date.now()}`,
            name,
            email,
            phone,
            avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
            createdAt: new Date().toISOString()
        };

        users.push(newUser);
        localStorage.setItem(USERS_KEY, JSON.stringify(users));

        return { success: true, user: newUser };
    },

    // Login user
    login: async (email: string, password: string): Promise<AuthResponse> => {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 500));

        const users = getStoredUsers();
        const user = users.find(u => u.email === email);

        if (!user) {
            return { success: false, error: 'Invalid email or password' };
        }

        // In a real app, we'd verify password hash
        // For demo, any password works
        localStorage.setItem(SESSION_KEY, JSON.stringify(user));

        return { success: true, user };
    },

    // Logout user
    logout: () => {
        localStorage.removeItem(SESSION_KEY);
    },

    // Get current user
    getCurrentUser: (): User | null => {
        if (typeof window === 'undefined') return null;

        const session = localStorage.getItem(SESSION_KEY);
        if (!session) return null;

        try {
            return JSON.parse(session);
        } catch {
            return null;
        }
    },

    // Check if user is authenticated
    isAuthenticated: (): boolean => {
        return authService.getCurrentUser() !== null;
    }
};

// Helper to get stored users
function getStoredUsers(): User[] {
    if (typeof window === 'undefined') return [];

    const stored = localStorage.getItem(USERS_KEY);
    if (!stored) return [];

    try {
        return JSON.parse(stored);
    } catch {
        return [];
    }
}

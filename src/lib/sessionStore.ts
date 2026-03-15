/**
 * Session Store - Manages user session persistence
 * Helps prevent users from being logged out unexpectedly
 */

const SESSION_KEY = 'foodio_session';
const SESSION_EXPIRY_KEY = 'foodio_session_expiry';
const SESSION_DURATION = 7 * 24 * 60 * 60 * 1000; // 7 days

export interface SessionData {
  userId: string;
  email: string;
  timestamp: number;
}

const getWindow = () => {
  if (typeof globalThis === 'undefined') return undefined;
  return globalThis.window;
};

export const sessionStore = {
  /**
   * Save session data to localStorage
   */
  saveSession: (userId: string, email: string) => {
    const win = getWindow();
    if (!win) return;
    
    try {
      const sessionData: SessionData = {
        userId,
        email,
        timestamp: Date.now(),
      };
      
      win.localStorage.setItem(SESSION_KEY, JSON.stringify(sessionData));
      win.localStorage.setItem(SESSION_EXPIRY_KEY, (Date.now() + SESSION_DURATION).toString());
    } catch (error) {
      console.error('Error saving session:', error);
    }
  },

  /**
   * Get stored session data from localStorage
   */
  getSession: (): SessionData | null => {
    const win = getWindow();
    if (!win) return null;
    
    try {
      const expiryTime = win.localStorage.getItem(SESSION_EXPIRY_KEY);
      
      // Check if session has expired
      if (expiryTime && Date.now() > Number.parseInt(expiryTime, 10)) {
        sessionStore.clearSession();
        return null;
      }
      
      const sessionStr = win.localStorage.getItem(SESSION_KEY);
      return sessionStr ? JSON.parse(sessionStr) : null;
    } catch (error) {
      console.error('Error retrieving session:', error);
      return null;
    }
  },

  /**
   * Clear session data from localStorage
   */
  clearSession: () => {
    const win = getWindow();
    if (!win) return;
    
    try {
      win.localStorage.removeItem(SESSION_KEY);
      win.localStorage.removeItem(SESSION_EXPIRY_KEY);
    } catch (error) {
      console.error('Error clearing session:', error);
    }
  },

  /**
   * Refresh session expiry time
   */
  refreshSession: () => {
    const win = getWindow();
    if (!win) return;
    
    try {
      const session = sessionStore.getSession();
      if (session) {
        win.localStorage.setItem(SESSION_EXPIRY_KEY, (Date.now() + SESSION_DURATION).toString());
      }
    } catch (error) {
      console.error('Error refreshing session:', error);
    }
  },

  /**
   * Check if session is valid
   */
  isSessionValid: (): boolean => {
    const session = sessionStore.getSession();
    return !!session;
  },
};

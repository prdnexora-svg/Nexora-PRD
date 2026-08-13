import { supabase } from '../lib/supabase';
import type { Database } from '../lib/database.types';

export const authService = {
  /**
   * Sign up a new user with email and password
   */
  async signUp(email: string, password: string, options?: { data?: object }) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options,
    });
    
    if (error) throw error;
    return data;
  },

  /**
   * Sign in an existing user with email and password
   */
  async signIn(email: string, password: string) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    
    if (error) throw error;
    return data;
  },

  /**
   * Sign out the current user
   */
  async signOut() {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  },

  /**
   * Get the current session
   */
  async getSession() {
    const { data, error } = await supabase.auth.getSession();
    if (error) throw error;
    return data.session;
  },

  /**
   * Get the current authenticated user
   */
  async getUser() {
    const { data, error } = await supabase.auth.getUser();
    if (error) throw error;
    return data.user;
  },

  /**
   * Subscribe to auth state changes
   */
  onAuthStateChange(callback: (event: string, session: any) => void) {
    const { data } = supabase.auth.onAuthStateChange(callback);
    return data.subscription;
  }
};

// Supabase Configuration
export const SUPABASE_URL = 'https://vmxupjuysmrflfrqyygf.supabase.co';
export const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZteHVwanV5c21yZmxmcnF5eWdmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjYyMjc2MDUsImV4cCI6MjA4MTgwMzYwNX0.rFxqNWXaa8anhbtQWIxvlM0CePq3kahXmSo8ppxgkJk'; // Replace with your actual anon key

// Simple Supabase client using fetch API
export const supabaseRequest = async (endpoint, options = {}) => {
    const url = `${SUPABASE_URL}/rest/v1/${endpoint}`;
    const headers = {
        'apikey': SUPABASE_ANON_KEY,
        'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
        'Content-Type': 'application/json',
        'Prefer': 'return=representation',
        ...options.headers
    };

    const response = await fetch(url, {
        ...options,
        headers
    });

    if (!response.ok) {
        const error = await response.text();
        throw new Error(error);
    }

    return response.json();
};

// Check if Supabase is configured
export const isSupabaseConfigured = () => {
    return !SUPABASE_URL.includes('YOUR_') && !SUPABASE_ANON_KEY.includes('YOUR_');
};
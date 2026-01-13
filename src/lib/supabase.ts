import { createClient } from '@supabase/supabase-js';
import { env } from '~/env';

// Database type definitions
export type Database = {
    public: {
        Tables: {
            users: {
                Row: {
                    id: string;
                    name: string;
                    badges: string[];
                };
                Insert: {
                    id?: string;
                    name: string;
                    badges?: string[];
                };
                Update: {
                    id?: string;
                    name?: string;
                    badges?: string[];
                };
            };
            watches: {
                Row: {
                    id: string;
                    title: string;
                    description: string;
                    images: string[];
                    current_bid: number;
                    starting_price: number;
                    ends_at: string;
                    status: 'active' | 'coming_soon' | 'ended';
                    seller_id: string;
                    created_at: string;
                };
                Insert: {
                    id?: string;
                    title: string;
                    description: string;
                    images?: string[];
                    current_bid?: number;
                    starting_price: number;
                    ends_at: string;
                    status?: 'active' | 'coming_soon' | 'ended';
                    seller_id: string;
                    created_at?: string;
                };
                Update: {
                    id?: string;
                    title?: string;
                    description?: string;
                    images?: string[];
                    current_bid?: number;
                    starting_price?: number;
                    ends_at?: string;
                    status?: 'active' | 'coming_soon' | 'ended';
                    seller_id?: string;
                    created_at?: string;
                };
            };
            bids: {
                Row: {
                    id: string;
                    watch_id: string;
                    user_id: string;
                    amount: number;
                    timestamp: string;
                };
                Insert: {
                    id?: string;
                    watch_id: string;
                    user_id: string;
                    amount: number;
                    timestamp?: string;
                };
                Update: {
                    id?: string;
                    watch_id?: string;
                    user_id?: string;
                    amount?: number;
                    timestamp?: string;
                };
            };
        };
    };
};

// Create a single supabase client for interacting with your database
export const supabase = createClient<Database>(
    env.NEXT_PUBLIC_SUPABASE_URL,
    env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

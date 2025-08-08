import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://fbicrhgcissypbflyyoz.supabase.co'; // TODO: Replace with your Supabase URL
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZiaWNyaGdjaXNzeXBiZmx5eW96Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQyODk5MTQsImV4cCI6MjA2OTg2NTkxNH0.NQMxwx_ToE8HaXcheMFeRhANvkFdfuQeBwTCCTod-So'; // TODO: Replace with your Supabase anon key

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export default supabase;

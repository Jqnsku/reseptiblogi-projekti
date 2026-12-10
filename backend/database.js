const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;

console.log("URL löytyy:", !!process.env.SUPABASE_URL);
console.log("KEY löytyy:", !!process.env.SUPABASE_KEY);

console.log("URL:", typeof supabaseUrl);
console.log("KEY:", typeof supabaseKey);

if (!supabaseUrl || !supabaseKey) {
    throw new Error('Supabase environment variables are missing');
}

const supabase = createClient(supabaseUrl, supabaseKey);

module.exports = { supabase };

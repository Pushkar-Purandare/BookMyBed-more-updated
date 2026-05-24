// js/supabaseClient.js

// Use the global Supabase object provided by the CDN script in your HTML
const supabaseUrl = "https://agjmhfnzerwimorsngmr.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFnam1oZm56ZXJ3aW1vcnNuZ21yIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk1NTE1OTYsImV4cCI6MjA5NTEyNzU5Nn0.wl560whY3pb-fI6xoj_7_YKNgQXKEs5yKuzhY6yETwA";

// Create the client using the global `window.supabase`
export const supabaseClient = window.supabase.createClient(supabaseUrl, supabaseAnonKey);

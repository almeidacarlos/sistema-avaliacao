import { createClient } from '@supabase/supabase-js';

const supabaseUrl = "https://vhipnxhtwecokwsfjycb.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZoaXBueGh0d2Vjb2t3c2ZqeWNiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTU3MzMzMDIsImV4cCI6MjA3MTMwOTMwMn0.qlt9mLxy-wr9sSqBPREOJzdzQl-Xqu2yf3O2YiWLdp0";

export const supabase = createClient(supabaseUrl, supabaseKey);

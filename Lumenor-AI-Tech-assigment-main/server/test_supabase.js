import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://pbmvaekyxoyaqkyrwnqp.supabase.co';
const supabaseKey = 'sb_publishable_Te6bpnIBS6ou2O19W-p1MA_k4QxJm5I';

const supabase = createClient(supabaseUrl, supabaseKey);

async function testConnection() {
  console.log("Testing Supabase connection...");
  const { data, error } = await supabase.from('products').select('*').limit(1);
  if (error) {
    console.error("Error:", error);
  } else {
    console.log("Success! Data:", data);
  }
}

testConnection();

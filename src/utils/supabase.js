import { createClient } from '@supabase/supabase-js';

const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL || 'https://shywcgcbdrjiqtczlfcm.supabase.co';
const supabaseKey =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  'sb_publishable_BzCBwLiC7f9D2uQ2g4Mj1w_NmLtJ7yz';

export const supabase = createClient(supabaseUrl, supabaseKey);

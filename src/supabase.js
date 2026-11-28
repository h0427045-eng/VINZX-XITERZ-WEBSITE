
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://eemvqlxtizogvzanrvyw.supabase.co';

const SUPABASE_ANON_KEY = 'sb_publishable_ITJZL6OOS1M_FKtq-pf3HA_vr5PLXPv';

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);

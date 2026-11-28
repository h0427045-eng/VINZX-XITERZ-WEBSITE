
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://eemvqlxtizogvzanrvyw.supabase.co';

const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVlbXZxbHh0aXpvZ3Z6YW5ydnl3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU2Njk4NjEsImV4cCI6MjExMTI0NTg2MX0.MxU2vZEt2T5wWdauH0yWPRdQvnlxapcxXo7fndjHnSQ';

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);

import { createClient } from "@supabase/supabase-js"

const supabaseUrl = 'https://kudoudoywldbmmcpiajw.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imt1ZG91ZG95d2xkYm1tY3BpYWp3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzMxOTQzOTUsImV4cCI6MjA4ODc3MDM5NX0.jRSXgPLuVPXx1-F4RDQuN5SbcmgP6ndKtXW33sRRi9E';

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

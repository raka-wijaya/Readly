import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://myhlaxxvjhkdbgwftyhr.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im15aGxheHh2amhrZGJnd2Z0eWhyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzUzMzEzMzMsImV4cCI6MjA5MDkwNzMzM30.4vnqZlxpUnKXvzCCFw2VspywobY1CirjWt1u8Vr6NiU'

export const supabase = createClient(supabaseUrl, supabaseKey) 
// Environment configuration for development
export const env = {
  SUPABASE_URL: import.meta.env.VITE_SUPABASE_URL || 'https://aqtxjcsrcalrlhwfbkgq.supabase.co',
  SUPABASE_ANON_KEY: import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFxdHhqY3NyY2Fscmxod2Zia2dxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTgyNTgxOTIsImV4cCI6MjA3MzgzNDE5Mn0.v43xevycfX3DVXrDvx80dw7Jj64W8sgHWSCgQRGCQ5I',
  DEV_MODE: import.meta.env.VITE_DEV_MODE === 'true' || true,
}

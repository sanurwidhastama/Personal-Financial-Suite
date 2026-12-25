// SAN SOLUTIONS — Konfigurasi Supabase (Aman untuk GitHub Pages / Open Source)
//
// Isi nilai di bawah dari Dashboard Supabase:
//   Project Settings -> API -> Project URL & anon/publishable key
//
// PENTING:
// - HANYA gunakan "anon" / "publishable" key di file ini.
// - JANGAN PERNAH memasukkan "service_role" / secret key ke file frontend!
// - Pastikan supabase_schema.sql sudah dijalankan agar Row Level Security (RLS) aktif.

window.SAN_CONFIG = {
  SUPABASE_URL: 'https://zrjqzfcjiukrarbxcfdn.supabase.co',
  SUPABASE_ANON_KEY: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpyanF6ZmNqaXVrcmFyYnhjZmRuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTgxOTUyMDEsImV4cCI6MjExMzc3MTIwMX0.sMGAhRwqyY6i2RhNRhtJL_4GY4mvcrcgMdDME9M46P0'
};

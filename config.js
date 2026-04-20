// ============================================================
// PLAY MATCH MULTIPLICATION — Supabase Configuration
// ============================================================
// INSTRUKSI:
// 1. Buka https://supabase.com → masuk ke project kamu
// 2. Klik Settings → API
// 3. Salin "Project URL" dan "anon/public key"
// 4. Ganti dua nilai di bawah ini
// ============================================================

const SUPABASE_URL      = 'https://ocyogwwwrrnfvtsfmifw.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9jeW9nd3d3cnJuZnZ0c2ZtaWZ3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY2OTYyNTYsImV4cCI6MjA5MjI3MjI1Nn0.KkrrMeqUjjmwOp4ngTofiXr42VC4PDKuWP0_ynhuyss';

const _lib = window.supabase || window.supabaseJs;
if (!_lib || typeof _lib.createClient !== 'function') {
    console.warn('[MathWorld] Supabase tidak tersedia. Data disimpan lokal.');
    window.db = null;
} else {
    window.db = _lib.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
}

-- SAN SOLUTIONS — Personal Financial Suite
-- Skema Database PostgreSQL untuk Supabase (dengan Row Level Security / RLS)
--
-- Cara pakai:
-- 1. Buka dashboard project Supabase Anda
-- 2. Masuk ke menu "SQL Editor" -> "New query"
-- 3. Paste seluruh isi file ini, lalu klik "Run"

CREATE TABLE IF NOT EXISTS public.user_states (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  state_json jsonb NOT NULL DEFAULT '{}'::jsonb,
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Aktifkan Row Level Security (WAJIB agar data tiap user terisolasi & aman)
ALTER TABLE public.user_states ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can view own state" ON public.user_states;
CREATE POLICY "Users can view own state"
  ON public.user_states FOR SELECT
  USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert own state" ON public.user_states;
CREATE POLICY "Users can insert own state"
  ON public.user_states FOR INSERT
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update own state" ON public.user_states;
CREATE POLICY "Users can update own state"
  ON public.user_states FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete own state" ON public.user_states;
CREATE POLICY "Users can delete own state"
  ON public.user_states FOR DELETE
  USING (auth.uid() = user_id);

-- Otomatis perbarui kolom updated_at setiap kali data diubah
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_user_states_updated_at ON public.user_states;
CREATE TRIGGER trg_user_states_updated_at
  BEFORE UPDATE ON public.user_states
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

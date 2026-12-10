-- LKPD: daftar nama anggota kelompok per siswa (dikirim dari halaman LKPD)
-- Siswa mengirim nama kelompok; siswa membaca miliknya sendiri, guru membaca semua.
CREATE TABLE IF NOT EXISTS public.lkpd_groups (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  member_names JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (user_id)
);

CREATE INDEX IF NOT EXISTS idx_lkpd_groups_user ON public.lkpd_groups(user_id);

GRANT SELECT, INSERT, UPDATE ON public.lkpd_groups TO authenticated;

ALTER TABLE public.lkpd_groups ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "lkpd_groups_select_own_or_guru" ON public.lkpd_groups;
CREATE POLICY "lkpd_groups_select_own_or_guru"
  ON public.lkpd_groups FOR SELECT
  TO authenticated
  USING (
    (SELECT auth.uid()) = user_id
    OR EXISTS (
      SELECT 1 FROM public.profiles p
      WHERE p.id = (SELECT auth.uid()) AND p.role = 'guru'
    )
  );

DROP POLICY IF EXISTS "lkpd_groups_insert_own" ON public.lkpd_groups;
CREATE POLICY "lkpd_groups_insert_own"
  ON public.lkpd_groups FOR INSERT
  TO authenticated
  WITH CHECK ((SELECT auth.uid()) = user_id);

DROP POLICY IF EXISTS "lkpd_groups_update_own" ON public.lkpd_groups;
CREATE POLICY "lkpd_groups_update_own"
  ON public.lkpd_groups FOR UPDATE
  TO authenticated
  USING ((SELECT auth.uid()) = user_id)
  WITH CHECK ((SELECT auth.uid()) = user_id);

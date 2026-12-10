/* ============================================================
   Migration: 002_create_songs_storage
   Description: Membuat tabel public.songs untuk metadata katalog
                lagu kustom, RLS policy (public read & write),
                serta storage policy untuk bucket 'songs'.
   Compatible with: PostgreSQL < 15 (DO $$ policy guard)
   Catatan: Policy publik dipakai karena gerbang Admin MeloSync
            berbasis passcode (sessionStorage), bukan Supabase Auth.
   ============================================================ */

/* ------------------------------------------------------------
   1. Tabel public.songs — metadata katalog lagu kustom.
      id BIGINT TANPA identity agar sinkron dengan id yang
      dibuat frontend (Date.now()) dan kolom INTEGER[] track_ids
      pada tabel playlists.
   ------------------------------------------------------------ */
CREATE TABLE IF NOT EXISTS public.songs (
    id             BIGINT PRIMARY KEY,
    title          TEXT NOT NULL,
    artist         TEXT NOT NULL,
    album          TEXT DEFAULT 'Single',
    duration       INTEGER DEFAULT 180,
    mood           TEXT DEFAULT 'Santai',
    genre          TEXT DEFAULT 'Pop',
    cover_url      TEXT,
    audio_url      TEXT,
    glow_primary   TEXT,
    glow_secondary TEXT,
    lyrics         JSONB,
    is_custom      BOOLEAN DEFAULT TRUE,
    uploaded_by    UUID,
    created_at     TIMESTAMPTZ DEFAULT NOW()
);

/* Index untuk urutan katalog terbaru */
CREATE INDEX IF NOT EXISTS songs_created_at_idx
    ON public.songs (created_at DESC);

/* ------------------------------------------------------------
   2. RLS pada songs — aktifkan
   ------------------------------------------------------------ */
ALTER TABLE public.songs ENABLE ROW LEVEL SECURITY;

/* ------------------------------------------------------------
   3. Policy tabel songs — public read & write.
      Guard pg_policies untuk kompatibilitas PG < 15.
   ------------------------------------------------------------ */
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies
        WHERE schemaname = 'public'
          AND tablename  = 'songs'
          AND policyname = 'songs_public_read'
    ) THEN
        CREATE POLICY songs_public_read
            ON public.songs FOR SELECT USING (true);
    END IF;

    IF NOT EXISTS (
        SELECT 1 FROM pg_policies
        WHERE schemaname = 'public'
          AND tablename  = 'songs'
          AND policyname = 'songs_public_insert'
    ) THEN
        CREATE POLICY songs_public_insert
            ON public.songs FOR INSERT WITH CHECK (true);
    END IF;

    IF NOT EXISTS (
        SELECT 1 FROM pg_policies
        WHERE schemaname = 'public'
          AND tablename  = 'songs'
          AND policyname = 'songs_public_update'
    ) THEN
        CREATE POLICY songs_public_update
            ON public.songs FOR UPDATE USING (true) WITH CHECK (true);
    END IF;

    IF NOT EXISTS (
        SELECT 1 FROM pg_policies
        WHERE schemaname = 'public'
          AND tablename  = 'songs'
          AND policyname = 'songs_public_delete'
    ) THEN
        CREATE POLICY songs_public_delete
            ON public.songs FOR DELETE USING (true);
    END IF;
END;
$$;

/* ------------------------------------------------------------
   4. Storage policy untuk bucket 'songs'.
      Bucket dibuat manual via dashboard (Public bucket = ON).
      Policy ini mengizinkan read, insert, dan delete objek
      pada bucket tersebut, pada folder songs/audio dan songs/covers.
   ------------------------------------------------------------ */
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies
        WHERE schemaname = 'storage'
          AND tablename  = 'objects'
          AND policyname = 'songs_objects_read'
    ) THEN
        CREATE POLICY songs_objects_read
            ON storage.objects FOR SELECT
            USING (bucket_id = 'songs');
    END IF;

    IF NOT EXISTS (
        SELECT 1 FROM pg_policies
        WHERE schemaname = 'storage'
          AND tablename  = 'objects'
          AND policyname = 'songs_objects_insert'
    ) THEN
        CREATE POLICY songs_objects_insert
            ON storage.objects FOR INSERT
            WITH CHECK (bucket_id = 'songs');
    END IF;

    IF NOT EXISTS (
        SELECT 1 FROM pg_policies
        WHERE schemaname = 'storage'
          AND tablename  = 'objects'
          AND policyname = 'songs_objects_delete'
    ) THEN
        CREATE POLICY songs_objects_delete
            ON storage.objects FOR DELETE
            USING (bucket_id = 'songs');
    END IF;
END;
$$;

/* ------------------------------------------------------------
   5. Reload schema cache REST API agar tabel songs langsung
      dikenali oleh supabase-js.
   ------------------------------------------------------------ */
NOTIFY pgrst, 'reload schema';

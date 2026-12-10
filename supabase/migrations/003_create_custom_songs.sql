/* ============================================================
   Migration: 003_create_custom_songs
   Deskripsi : Tabel khusus public.custom_songs untuk metadata
               lagu kustom yang diunggah Admin dari UI.

   Alasan    : Tabel public.songs bawaan (001_init_schema) memakai
               skema berbeda (id UUID, artist_id, album_id,
               duration_seconds, dll) sehingga tidak cocok dengan
               id kustom frontend (BIGINT dari Date.now()).
               Tabel terpisah mencegah error kolom saat INSERT.

   Kompatibel: PostgreSQL < 15 (guard pg_policies via DO $$ ... END $$)
   ============================================================ */

CREATE TABLE IF NOT EXISTS public.custom_songs (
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
    uploaded_by    UUID,
    created_at     TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS custom_songs_created_at_idx
    ON public.custom_songs (created_at DESC);

ALTER TABLE public.custom_songs ENABLE ROW LEVEL SECURITY;

/* ------------------------------------------------------------
   RLS policy: public read/write (lagu katalog bersifat publik).
   Path storage tetap di bucket 'songs'.
   ------------------------------------------------------------ */
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies
        WHERE schemaname = 'public' AND tablename = 'custom_songs'
          AND policyname = 'custom_songs_public_read'
    ) THEN
        CREATE POLICY custom_songs_public_read
            ON public.custom_songs FOR SELECT USING (true);
    END IF;

    IF NOT EXISTS (
        SELECT 1 FROM pg_policies
        WHERE schemaname = 'public' AND tablename = 'custom_songs'
          AND policyname = 'custom_songs_public_insert'
    ) THEN
        CREATE POLICY custom_songs_public_insert
            ON public.custom_songs FOR INSERT WITH CHECK (true);
    END IF;

    IF NOT EXISTS (
        SELECT 1 FROM pg_policies
        WHERE schemaname = 'public' AND tablename = 'custom_songs'
          AND policyname = 'custom_songs_public_update'
    ) THEN
        CREATE POLICY custom_songs_public_update
            ON public.custom_songs FOR UPDATE USING (true) WITH CHECK (true);
    END IF;

    IF NOT EXISTS (
        SELECT 1 FROM pg_policies
        WHERE schemaname = 'public' AND tablename = 'custom_songs'
          AND policyname = 'custom_songs_public_delete'
    ) THEN
        CREATE POLICY custom_songs_public_delete
            ON public.custom_songs FOR DELETE USING (true);
    END IF;
END;
$$;

NOTIFY pgrst, 'reload schema';

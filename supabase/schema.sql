-- ============================================================
-- LOVIFY / AMIGO - Supabase Database Schema
-- Run this entire script in Supabase SQL Editor (one shot)
-- ============================================================

-- 1. PROFILES (auto-created when a user signs up)
CREATE TABLE public.profiles
(
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name TEXT,
    email TEXT,
    phone TEXT,
    gender TEXT CHECK (gender IN ('Male', 'Female', 'Other')),
    date_of_birth DATE,
    avatar_url TEXT,
    bio TEXT,
    location TEXT,
    latitude DOUBLE PRECISION,
    longitude DOUBLE PRECISION,
    is_verified BOOLEAN DEFAULT FALSE,
    is_online BOOLEAN DEFAULT FALSE,
    is_premium BOOLEAN DEFAULT FALSE,
    last_seen TIMESTAMPTZ DEFAULT NOW(),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. USER PHOTOS (up to 6 photos per user)
CREATE TABLE public.user_photos
(
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    photo_url TEXT NOT NULL,
    is_primary BOOLEAN DEFAULT FALSE,
    order_index INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. USER INTERESTS
CREATE TABLE public.user_interests
(
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    interest TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, interest)
);

-- 4. SWIPES (like / nope / superlike)
CREATE TABLE public.swipes
(
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    swiper_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    swiped_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    action TEXT NOT NULL CHECK (action IN ('like', 'nope', 'superlike')),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(swiper_id, swiped_id)
);

-- 5. MATCHES (created when two users like each other)
CREATE TABLE public.matches
(
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user1_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    user2_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    matched_at TIMESTAMPTZ DEFAULT NOW(),
    is_active BOOLEAN DEFAULT TRUE,
    UNIQUE(user1_id, user2_id)
);

-- 6. CONVERSATIONS
CREATE TABLE public.conversations
(
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    match_id UUID REFERENCES public.matches(id) ON DELETE CASCADE,
    last_message TEXT,
    last_message_at TIMESTAMPTZ DEFAULT NOW(),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. MESSAGES
CREATE TABLE public.messages
(
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    conversation_id UUID NOT NULL REFERENCES public.conversations(id) ON DELETE CASCADE,
    sender_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    message_type TEXT DEFAULT 'text' CHECK (message_type IN ('text', 'image', 'audio', 'video')),
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. AI CHARACTERS (user-created AI companions)
CREATE TABLE public.ai_characters
(
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    creator_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    age INTEGER,
    zodiac TEXT,
    occupation TEXT,
    bio TEXT,
    image_url TEXT,
    language TEXT DEFAULT 'English',
    voice TEXT,
    is_verified BOOLEAN DEFAULT FALSE,
    is_online BOOLEAN DEFAULT FALSE,
    level INTEGER DEFAULT 1,
    relationship TEXT DEFAULT 'New',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 9. AI CHARACTER PHOTOS
CREATE TABLE public.ai_character_photos
(
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    character_id UUID NOT NULL REFERENCES public.ai_characters(id) ON DELETE CASCADE,
    photo_url TEXT NOT NULL,
    order_index INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 10. AI CHARACTER INTERESTS
CREATE TABLE public.ai_character_interests
(
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    character_id UUID NOT NULL REFERENCES public.ai_characters(id) ON DELETE CASCADE,
    interest TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(character_id, interest)
);

-- 11. AI CONVERSATIONS (chats with AI characters)
CREATE TABLE public.ai_conversations
(
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    character_id UUID NOT NULL REFERENCES public.ai_characters(id) ON DELETE CASCADE,
    last_message TEXT,
    last_message_at TIMESTAMPTZ DEFAULT NOW(),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 12. AI MESSAGES
CREATE TABLE public.ai_messages
(
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    conversation_id UUID NOT NULL REFERENCES public.ai_conversations(id) ON DELETE CASCADE,
    sender_type TEXT NOT NULL CHECK (sender_type IN ('user', 'ai')),
    content TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 13. USER SETTINGS
CREATE TABLE public.user_settings
(
    id UUID PRIMARY KEY REFERENCES public.profiles(id) ON DELETE CASCADE,
    app_theme TEXT DEFAULT 'dark' CHECK (app_theme IN ('light', 'dark', 'system')),
    notifications_enabled BOOLEAN DEFAULT TRUE,
    show_online_status BOOLEAN DEFAULT TRUE,
    distance_unit TEXT DEFAULT 'km' CHECK (distance_unit IN ('km', 'miles')),
    max_distance INTEGER DEFAULT 50,
    age_range_min INTEGER DEFAULT 18,
    age_range_max INTEGER DEFAULT 50,
    show_me TEXT DEFAULT 'Everyone' CHECK (show_me IN ('Men', 'Women', 'Everyone')),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 14. REPORTS
CREATE TABLE public.reports
(
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    reporter_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    reported_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    reason TEXT NOT NULL,
    description TEXT,
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'reviewed', 'resolved')),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 15. PAYMENT METHODS
CREATE TABLE public.payment_methods
(
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    method_type TEXT NOT NULL CHECK (method_type IN ('card', 'paypal', 'apple_pay', 'google_pay', 'mpesa')),
    label TEXT,
    last_four TEXT,
    is_default BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 16. SUBSCRIPTIONS
CREATE TABLE public.subscriptions
(
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    plan TEXT NOT NULL CHECK
    (plan IN
    ('free', 'premium_monthly', 'premium_yearly')),
  status TEXT DEFAULT 'active' CHECK
    (status IN
    ('active', 'cancelled', 'expired')),
  started_at TIMESTAMPTZ DEFAULT NOW
    (),
  expires_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW
    ()
);

    -- 17. LINKED ACCOUNTS
    CREATE TABLE public.linked_accounts
    (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
        provider TEXT NOT NULL CHECK (provider IN ('google', 'facebook', 'apple', 'instagram')),
        provider_account_id TEXT,
        linked_at TIMESTAMPTZ DEFAULT NOW(),
        UNIQUE(user_id, provider)
    );


    -- ============================================================
    -- INDEXES for performance
    -- ============================================================
    CREATE INDEX idx_user_photos_user_id ON public.user_photos(user_id);
    CREATE INDEX idx_user_interests_user_id ON public.user_interests(user_id);
    CREATE INDEX idx_swipes_swiper ON public.swipes(swiper_id);
    CREATE INDEX idx_swipes_swiped ON public.swipes(swiped_id);
    CREATE INDEX idx_matches_user1 ON public.matches(user1_id);
    CREATE INDEX idx_matches_user2 ON public.matches(user2_id);
    CREATE INDEX idx_messages_conversation ON public.messages(conversation_id);
    CREATE INDEX idx_messages_created ON public.messages(created_at);
    CREATE INDEX idx_ai_characters_creator ON public.ai_characters(creator_id);
    CREATE INDEX idx_ai_messages_conversation ON public.ai_messages(conversation_id);
    CREATE INDEX idx_profiles_location ON public.profiles(latitude, longitude);


    -- ============================================================
    -- ROW LEVEL SECURITY (RLS) POLICIES
    -- ============================================================

    ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
    ALTER TABLE public.user_photos ENABLE ROW LEVEL SECURITY;
    ALTER TABLE public.user_interests ENABLE ROW LEVEL SECURITY;
    ALTER TABLE public.swipes ENABLE ROW LEVEL SECURITY;
    ALTER TABLE public.matches ENABLE ROW LEVEL SECURITY;
    ALTER TABLE public.conversations ENABLE ROW LEVEL SECURITY;
    ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;
    ALTER TABLE public.ai_characters ENABLE ROW LEVEL SECURITY;
    ALTER TABLE public.ai_character_photos ENABLE ROW LEVEL SECURITY;
    ALTER TABLE public.ai_character_interests ENABLE ROW LEVEL SECURITY;
    ALTER TABLE public.ai_conversations ENABLE ROW LEVEL SECURITY;
    ALTER TABLE public.ai_messages ENABLE ROW LEVEL SECURITY;
    ALTER TABLE public.user_settings ENABLE ROW LEVEL SECURITY;
    ALTER TABLE public.reports ENABLE ROW LEVEL SECURITY;
    ALTER TABLE public.payment_methods ENABLE ROW LEVEL SECURITY;
    ALTER TABLE public.subscriptions ENABLE ROW LEVEL SECURITY;
    ALTER TABLE public.linked_accounts ENABLE ROW LEVEL SECURITY;

    -- PROFILES
    CREATE POLICY "Users can view all profiles" ON public.profiles FOR
    SELECT USING (true);
    CREATE POLICY "Users can update own profile" ON public.profiles FOR
    UPDATE USING (auth.uid()
    = id);
    CREATE POLICY "Users can insert own profile" ON public.profiles FOR
    INSERT WITH CHECK (auth.uid() =
    id);

    -- USER PHOTOS
    CREATE POLICY "Anyone can view user photos" ON public.user_photos FOR
    SELECT USING (true);
    CREATE POLICY "Users can manage own photos" ON public.user_photos FOR ALL USING
    (auth.uid
    () = user_id);

    -- USER INTERESTS
    CREATE POLICY "Anyone can view interests" ON public.user_interests FOR
    SELECT USING (true);
    CREATE POLICY "Users can manage own interests" ON public.user_interests FOR ALL USING
    (auth.uid
    () = user_id);

    -- SWIPES
    CREATE POLICY "Users can view own swipes" ON public.swipes FOR
    SELECT USING (auth.uid() = swiper_id);
    CREATE POLICY "Users can create swipes" ON public.swipes FOR
    INSERT WITH CHECK (auth.uid() =
    swiper_id);

    -- MATCHES
    CREATE POLICY "Users can view own matches" ON public.matches FOR
    SELECT USING (auth.uid() = user1_id OR auth.uid() = user2_id);
    CREATE POLICY "System can create matches" ON public.matches FOR
    INSERT WITH CHECK (auth.uid() =
    user1_id
    OR
    auth
    .uid
    () = user2_id);

    -- CONVERSATIONS
    CREATE POLICY "Users can view own conversations" ON public.conversations
  FOR
    SELECT USING (
    EXISTS (
      SELECT 1
        FROM public.matches
        WHERE matches.id = conversations.match_id
            AND (matches.user1_id = auth.uid() OR matches.user2_id = auth.uid())
    )
  );

    CREATE POLICY "Users can create conversations" ON public.conversations
  FOR
    INSERT WITH CHECK
        (
        EXISTS (
        SELECT 1 F
    OM public.matches

    WHERE matches.id = match_id
        AND (matches.user1_id = auth.uid() OR matches.user2_id = auth.uid())
    )
    );

    -- MESSAGES
    CREATE POLICY "Users can view messages in their conversations" ON public.messages
  FOR
    SELECT USING (
    EXISTS (
      SELECT 1
        FROM public.conversations c
            JOIN public.matches m ON m.id = c.match_id
        WHERE c.id = messages.conversation_id
            AND (m.user1_id = auth.uid() OR m.user2_id = auth.uid())
    )
  );

    CREATE POLICY "Users can send messages" ON public.messages FOR
    INSERT WITH CHECK (auth.uid() =
    sender_id);

    -- AI CHARACTERS
    CREATE POLICY "Anyone can view AI characters" ON public.ai_characters FOR
    SELECT USING (true);
    CREATE POLICY "Users can manage own AI characters" ON public.ai_characters FOR ALL USING
    (auth.uid
    () = creator_id);

    -- AI CHARACTER PHOTOS
    CREATE POLICY "Anyone can view AI character photos" ON public.ai_character_photos FOR
    SELECT USING (true);
    CREATE POLICY "Creators can manage AI character photos" ON public.ai_character_photos
  FOR ALL USING
    (
    EXISTS
    (
      SELECT 1
    FROM public.ai_characters
    WHERE ai_characters.id = ai_character_photos.character_id
        AND ai_characters.creator_id = auth.uid()
    )
    );

    -- AI CHARACTER INTERESTS
    CREATE POLICY "Anyone can view AI character interests" ON public.ai_character_interests FOR
    SELECT USING (true);
    CREATE POLICY "Creators can manage AI character interests" ON public.ai_character_interests
  FOR ALL USING
    (
    EXISTS
    (
      SELECT 1
    FROM public.ai_characters
    WHERE ai_characters.id = ai_character_interests.character_id
        AND ai_characters.creator_id = auth.uid()
    )
    );

    -- AI CONVERSATIONS
    CREATE POLICY "Users can view own AI conversations" ON public.ai_conversations FOR
    SELECT USING (auth.uid() = user_id);
    CREATE POLICY "Users can create AI conversations" ON public.ai_conversations FOR
    INSERT WITH CHECK (auth.uid() =
    user_id);

    -- AI MESSAGES
    CREATE POLICY "Users can view own AI messages" ON public.ai_messages
  FOR
    SELECT USING (
    EXISTS (
      SELECT 1
        FROM public.ai_conversations
        WHERE ai_conversations.id = ai_messages.conversation_id
            AND ai_conversations.user_id = auth.uid()
    )
  );

    CREATE POLICY "Users can send AI messages" ON public.ai_messages
  FOR
    INSERT WITH CHECK
        (
        EXISTS (
        SELECT 1 F
    OM public.ai_conversations

    WHERE ai_conversations.id = ai_messages.conversation_id
        AND ai_conversations.user_id = auth.uid()
    )
    );

    -- USER SETTINGS
    CREATE POLICY "Users can view own settings" ON public.user_settings FOR
    SELECT USING (auth.uid() = id);
    CREATE POLICY "Users can manage own settings" ON public.user_settings FOR ALL USING
    (auth.uid
    () = id);

    -- REPORTS
    CREATE POLICY "Users can create reports" ON public.reports FOR
    INSERT WITH CHECK (auth.uid() =
    reporter_id);
    CREATE POLICY "Users can view own reports" ON public.reports FOR
    SELECT USING (auth.uid() = reporter_id);

    -- PAYMENT METHODS
    CREATE POLICY "Users can view own payment methods" ON public.payment_methods FOR
    SELECT USING (auth.uid() = user_id);
    CREATE POLICY "Users can manage own payment methods" ON public.payment_methods FOR ALL USING
    (auth.uid
    () = user_id);

    -- SUBSCRIPTIONS
    CREATE POLICY "Users can view own subscriptions" ON public.subscriptions FOR
    SELECT USING (auth.uid() = user_id);
    CREATE POLICY "Users can manage own subscriptions" ON public.subscriptions FOR ALL USING
    (auth.uid
    () = user_id);

    -- LINKED ACCOUNTS
    CREATE POLICY "Users can view own linked accounts" ON public.linked_accounts FOR
    SELECT USING (auth.uid() = user_id);
    CREATE POLICY "Users can manage own linked accounts" ON public.linked_accounts FOR ALL USING
    (auth.uid
    () = user_id);


    -- ============================================================
    -- FUNCTIONS & TRIGGERS
    -- ============================================================

    -- Auto-create profile + settings when a user signs up
    CREATE OR REPLACE FUNCTION public.handle_new_user
    ()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
    SET search_path
    = ''
AS $$
    BEGIN
        INSERT INTO public.profiles
            (id, full_name, email)
        VALUES
            (
                NEW.id,
                COALESCE(NEW.raw_user_meta_data ->> 'full_name', ''),
                NEW.email
  );

        INSERT INTO public.user_settings
            (id)
        VALUES
            (NEW.id);

        RETURN NEW;
    END;
    $$;

    CREATE TRIGGER on_auth_user_created
  AFTER
    INSERT ON
    auth.users
    FOR EACH ROW
    EXECUTE
    FUNCTION public.handle_new_user
    ();

    -- Auto-update updated_at timestamp
    CREATE OR REPLACE FUNCTION public.handle_updated_at
    ()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
    BEGIN
  NEW.updated_at = NOW
    ();
    RETURN NEW;
    END;
$$;

    CREATE TRIGGER set_profiles_updated_at
  BEFORE
    UPDATE ON public.profiles
  FOR EACH ROW
    EXECUTE
    FUNCTION public.handle_updated_at
    ();

    CREATE TRIGGER set_ai_characters_updated_at
  BEFORE
    UPDATE ON public.ai_characters
  FOR EACH ROW
    EXECUTE
    FUNCTION public.handle_updated_at
    ();

    CREATE TRIGGER set_user_settings_updated_at
  BEFORE
    UPDATE ON public.user_settings
  FOR EACH ROW
    EXECUTE
    FUNCTION public.handle_updated_at
    ();

    -- Auto-create match when mutual like detected
    CREATE OR REPLACE FUNCTION public.handle_new_swipe
    ()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
    SET search_path
    = ''
AS $$
    DECLARE
  match_exists BOOLEAN;
  new_match_id UUID;
    BEGIN
        IF NEW.action IN ('like', 'superlike') THEN
        SELECT EXISTS
        (
      SELECT 1
        FROM public.swipes
        WHERE swiper_id = NEW.swiped_id
            AND swiped_id = NEW.swiper_id
            AND action IN ('like', 'superlike')
    )
        INTO match_exists;

    IF match_exists THEN
    INSERT INTO public.matches
        (user1_id, user2_id)
    VALUES
        (
            LEAST(NEW.swiper_id, NEW.swiped_id),
            GREATEST(NEW.swiper_id, NEW.swiped_id)
      )
    ON CONFLICT
    (user1_id, user2_id) DO NOTHING
      RETURNING id INTO new_match_id;

    IF new_match_id IS NOT NULL THEN
    INSERT INTO public.conversations
        (match_id)
    VALUES
        (new_match_id);
    END
    IF;
    END
    IF;
  END
    IF;

  RETURN NEW;
    END;
$$;

    CREATE TRIGGER on_new_swipe
  AFTER
    INSERT ON public.
    swipes
    FOR
    EACH
    ROW
    EXECUTE
    FUNCTION public.handle_new_swipe
    ();

    -- Update conversation's last message
    CREATE OR REPLACE FUNCTION public.handle_new_message
    ()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
    BEGIN
        UPDATE public.conversations
  SET last_message = NEW.content,
      last_message_at = NEW.created_at
  WHERE id = NEW.conversation_id;
        RETURN NEW;
    END;
    $$;

    CREATE TRIGGER on_new_message
  AFTER
    INSERT ON public.
    messages
    FOR
    EACH
    ROW
    EXECUTE
    FUNCTION public.handle_new_message
    ();


    -- ============================================================
    -- STORAGE BUCKETS (for photo uploads)
    -- ============================================================
    INSERT INTO storage.buckets
        (id, name, public)
    VALUES
        ('avatars', 'avatars', true)
    ON CONFLICT
    (id) DO NOTHING;

    INSERT INTO storage.buckets
        (id, name, public)
    VALUES
        ('photos', 'photos', true)
    ON CONFLICT
    (id) DO NOTHING;

    INSERT INTO storage.buckets
        (id, name, public)
    VALUES
        ('ai-characters', 'ai-characters', true)
    ON CONFLICT
    (id) DO NOTHING;

    -- Storage policies
    CREATE POLICY "Users can upload avatars" ON storage.objects
  FOR
    INSERT WITH CHECK
        (bucket_id = 'av
    tars' AND (stor
    ge.foldername(name)
    
    )[1] = auth.uid
    ()::text);

    CREATE POLICY "Anyone can view avatars" ON storage.objects
  FOR
    SELECT USING (bucket_id = 'avatars');

    CREATE POLICY "Users can update own avatars" ON storage.objects
  FOR
    UPDATE USING (bucket_id = 'avatars'
    AND
    (storage.foldername
    (name))[1] = auth.uid
    ()::text);

    CREATE POLICY "Users can delete own avatars" ON storage.objects
  FOR
    DELETE USING (bucket_id
    = 'avatars' AND
    (storage.foldername
    (name))[1] = auth.uid
    ()::text);

    CREATE POLICY "Users can upload photos" ON storage.objects
  FOR
    INSERT WITH CHECK
        (bucket_id = 'ph
    tos' AND (stor
    ge.foldername(name)
    
    )[1] = auth.uid
    ()::text);

    CREATE POLICY "Anyone can view photos" ON storage.objects
  FOR
    SELECT USING (bucket_id = 'photos');

    CREATE POLICY "Users can update own photos" ON storage.objects
  FOR
    UPDATE USING (bucket_id = 'photos'
    AND
    (storage.foldername
    (name))[1] = auth.uid
    ()::text);

    CREATE POLICY "Users can delete own photos" ON storage.objects
  FOR
    DELETE USING (bucket_id
    = 'photos' AND
    (storage.foldername
    (name))[1] = auth.uid
    ()::text);

    CREATE POLICY "Users can upload AI character images" ON storage.objects
  FOR
    INSERT WITH CHECK
        (bucket_id = 'ai
    characters' AND (stor
    ge.foldername(name)
    
    )[1] = auth.uid
    ()::text);

    CREATE POLICY "Anyone can view AI character images" ON storage.objects
  FOR
    SELECT USING (bucket_id = 'ai-characters');

    CREATE POLICY "Users can update own AI character images" ON storage.objects
  FOR
    UPDATE USING (bucket_id = 'ai-characters'
    AND
    (storage.foldername
    (name))[1] = auth.uid
    ()::text);

    CREATE POLICY "Users can delete own AI character images" ON storage.objects
  FOR
    DELETE USING (bucket_id
    = 'ai-characters' AND
    (storage.foldername
    (name))[1] = auth.uid
    ()::text);

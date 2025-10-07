-- 1) Create enum for user roles
CREATE TYPE IF NOT EXISTS user_role AS ENUM ('Team Manager', 'Auctioneer', 'Admin');

-- 2) Create users table
CREATE TABLE IF NOT EXISTS public.users (
  id uuid PRIMARY KEY NOT NULL REFERENCES auth.users ON DELETE CASCADE,
  email text NOT NULL,
  username text,
  role user_role,
  banned_until timestamptz,
  created_at timestamptz NOT NULL DEFAULT timezone('utc'::text, now()),
  confirmed_at timestamptz,
  confirmation_sent_at timestamptz,
  is_anonymous boolean DEFAULT false,
  is_sso_user boolean DEFAULT false,
  invited_at timestamptz,
  last_sign_in_at timestamptz,
  phone text,
  raw_app_meta_data jsonb DEFAULT '{}'::jsonb,
  raw_user_meta_data jsonb DEFAULT '{}'::jsonb,
  updated_at timestamptz DEFAULT timezone('utc'::text, now()),
  providers text[] DEFAULT ARRAY[]::text[]
);

-- 3) Enable RLS
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

-- 4) Create RLS policies
CREATE POLICY users_select_own ON public.users
  FOR SELECT
  TO authenticated
  USING ((SELECT auth.uid()) = id);

CREATE POLICY users_update_own ON public.users
  FOR UPDATE
  TO authenticated
  USING ((SELECT auth.uid()) = id)
  WITH CHECK ((SELECT auth.uid()) = id);

CREATE POLICY users_insert_own ON public.users
  FOR INSERT
  TO authenticated
  WITH CHECK ((SELECT auth.uid()) = id);

-- 5) Trigger function to mirror auth.users into public.users
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  _role user_role;
  _meta_role text;
BEGIN
  -- Get the role from metadata safely
  _meta_role := NEW.raw_user_meta_data ->> 'role';

  RAISE NOTICE 'Handling new user: ID=%, Email=%, MetaRole=%', NEW.id, NEW.email, _meta_role;

  BEGIN
    IF _meta_role IS NULL OR length(trim(_meta_role)) = 0 THEN
      _role := 'Team Manager';
    ELSE
      _role := _meta_role::user_role;
    END IF;
  EXCEPTION WHEN OTHERS THEN
    RAISE NOTICE 'Invalid role value: %, defaulting to Team Manager', _meta_role;
    _role := 'Team Manager';
  END;

  -- Insert into public.users using values from auth.users row
  INSERT INTO public.users (
    id,
    email,
    username,
    role,
    created_at,
    confirmed_at,
    confirmation_sent_at,
    is_anonymous,
    is_sso_user,
    invited_at,
    last_sign_in_at,
    phone,
    raw_app_meta_data,
    raw_user_meta_data,
    updated_at,
    providers
  )
  VALUES (
    NEW.id,
    COALESCE(NEW.email, '')::text,
    NULL, -- username not present on auth.users row by default
    _role,
    timezone('utc'::text, now()),
    NULL,
    NULL,
    false,
    false,
    NULL,
    NULL,
    NULL,
    COALESCE(NEW.raw_app_meta_data, '{}'::jsonb),
    COALESCE(NEW.raw_user_meta_data, '{}'::jsonb),
    timezone('utc'::text, now()),
    ARRAY[]::text[]
  )
  ON CONFLICT (id) DO UPDATE
  SET
    email = EXCLUDED.email,
    raw_app_meta_data = EXCLUDED.raw_app_meta_data,
    raw_user_meta_data = EXCLUDED.raw_user_meta_data,
    updated_at = timezone('utc'::text, now()),
    role = EXCLUDED.role;

  RETURN NEW;
END;
$$;

-- 6) Create trigger that fires after a new auth.users row is created
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();
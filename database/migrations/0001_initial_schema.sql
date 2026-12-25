-- Small Pikin initial cloud data model
-- Apply through a reviewed migration process when the dedicated project is provisioned.

CREATE TABLE IF NOT EXISTS app_users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  auth_user_id TEXT NOT NULL UNIQUE,
  display_name TEXT,
  email TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS experiences (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_user_id UUID NOT NULL REFERENCES app_users(id) ON DELETE CASCADE,
  occasion TEXT NOT NULL CHECK (occasion IN ('birthday','love','graduation','family')),
  recipient TEXT NOT NULL,
  partner_name TEXT,
  relationship_date DATE,
  title TEXT NOT NULL,
  description TEXT,
  visibility TEXT NOT NULL DEFAULT 'private' CHECK (visibility IN ('private','unlisted','public')),
  share_slug TEXT UNIQUE,
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CHECK (occasion = 'love' OR (partner_name IS NULL AND relationship_date IS NULL))
);

CREATE TABLE IF NOT EXISTS experience_collaborators (
  experience_id UUID NOT NULL REFERENCES experiences(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES app_users(id) ON DELETE CASCADE,
  role TEXT NOT NULL DEFAULT 'editor' CHECK (role IN ('editor','viewer')),
  invited_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  accepted_at TIMESTAMPTZ,
  PRIMARY KEY (experience_id, user_id)
);

CREATE TABLE IF NOT EXISTS memories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  experience_id UUID NOT NULL REFERENCES experiences(id) ON DELETE CASCADE,
  created_by_user_id UUID REFERENCES app_users(id) ON DELETE SET NULL,
  caption TEXT NOT NULL DEFAULT '',
  media_object_key TEXT,
  media_type TEXT CHECK (media_type IN ('image','video','audio')),
  memory_date DATE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CHECK ((media_object_key IS NULL) = (media_type IS NULL))
);

CREATE TABLE IF NOT EXISTS experience_share_links (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  experience_id UUID NOT NULL REFERENCES experiences(id) ON DELETE CASCADE,
  token_hash TEXT NOT NULL UNIQUE,
  permission TEXT NOT NULL DEFAULT 'view' CHECK (permission IN ('view','contribute')),
  expires_at TIMESTAMPTZ,
  revoked_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS experiences_owner_updated_idx ON experiences(owner_user_id, updated_at DESC);
CREATE INDEX IF NOT EXISTS experiences_share_slug_idx ON experiences(share_slug) WHERE share_slug IS NOT NULL;
CREATE INDEX IF NOT EXISTS collaborators_user_idx ON experience_collaborators(user_id);
CREATE INDEX IF NOT EXISTS memories_experience_order_idx ON memories(experience_id, sort_order, created_at);
CREATE INDEX IF NOT EXISTS share_links_experience_idx ON experience_share_links(experience_id);

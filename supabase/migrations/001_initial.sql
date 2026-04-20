-- ÄUROS Initial Schema and RLS Policies
-- Milestone 1: Multi-tenancy foundation

-- 1. Organizations table
CREATE TABLE public.organizations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT now() NOT NULL,
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    stripe_customer_id TEXT UNIQUE,
    stripe_subscription_id TEXT,
    plan_tier TEXT DEFAULT 'free' NOT NULL -- free, pro, agency
);

-- 2. Organization Members (links users to organizations)
CREATE TABLE public.organization_members (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
    organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
    user_id UUID NOT NULL, -- references auth.users(id)
    role TEXT NOT NULL DEFAULT 'member', -- owner, admin, member
    UNIQUE(organization_id, user_id)
);

-- 3. Products table
CREATE TABLE public.products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT now() NOT NULL,
    organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    sku TEXT NOT NULL,
    description TEXT,
    data JSONB DEFAULT '{}'::jsonb NOT NULL,
    last_generated_at TIMESTAMPTZ,
    UNIQUE(organization_id, sku)
);

-- 4. Content Items (the 10 GEO types)
CREATE TABLE public.content_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT now() NOT NULL,
    product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
    organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
    type TEXT NOT NULL, -- description, faq, schema, blog, etc.
    content TEXT,
    status TEXT DEFAULT 'pending' NOT NULL, -- pending, generated, failing, decaying
    quality_score FLOAT,
    metadata JSONB DEFAULT '{}'::jsonb NOT NULL
);

-- 5. Generation Runs (tracking AI usage/cost)
CREATE TABLE public.generation_runs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
    organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
    user_id UUID NOT NULL,
    model TEXT NOT NULL,
    total_tokens INTEGER NOT NULL DEFAULT 0,
    cost NUMERIC(10, 5) NOT NULL DEFAULT 0,
    trace_id TEXT -- Langfuse trace ID
);

-- 6. AI Visibility Snapshots (citation metrics)
CREATE TABLE public.ai_visibility_snapshots (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
    organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
    product_id UUID REFERENCES public.products(id) ON DELETE SET NULL,
    platform TEXT NOT NULL, -- chatgpt, claude, perplexity, gemini
    citation_rate FLOAT NOT NULL DEFAULT 0,
    share_of_voice FLOAT NOT NULL DEFAULT 0,
    mention_excerpt TEXT
);

-- ─────────────────────────────────────────────────────────────────────────────
-- ENABLE RLS
-- ─────────────────────────────────────────────────────────────────────────────

ALTER TABLE public.organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.organization_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.content_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.generation_runs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_visibility_snapshots ENABLE ROW LEVEL SECURITY;

-- ─────────────────────────────────────────────────────────────────────────────
-- POLICIES
-- ─────────────────────────────────────────────────────────────────────────────

-- Helper function to check if user is in organization
CREATE OR REPLACE FUNCTION public.is_org_member(org_id UUID)
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.organization_members
    WHERE organization_members.organization_id = org_id
    AND organization_members.user_id = auth.uid()
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Organization Members policies
CREATE POLICY "Users can see their own memberships"
    ON public.organization_members FOR SELECT
    USING (auth.uid() = user_id);

-- Organizations policies
CREATE POLICY "Members can see their organizations"
    ON public.organizations FOR SELECT
    USING (public.is_org_member(id));

-- Products policies
CREATE POLICY "Members can manage organization products"
    ON public.products FOR ALL
    USING (public.is_org_member(organization_id))
    WITH CHECK (public.is_org_member(organization_id));

-- Content Items policies
CREATE POLICY "Members can manage organization content"
    ON public.content_items FOR ALL
    USING (public.is_org_member(organization_id))
    WITH CHECK (public.is_org_member(organization_id));

-- Generation Runs policies
CREATE POLICY "Members can see organization runs"
    ON public.generation_runs FOR SELECT
    USING (public.is_org_member(organization_id));

-- AI Visibility policies
CREATE POLICY "Members can see organization visibility data"
    ON public.ai_visibility_snapshots FOR SELECT
    USING (public.is_org_member(organization_id));

/*
# Create subscriptions and orders tables

## Purpose
Power the LaunchForge AI checkout flow. When a user upgrades, we record the
order and the resulting subscription. This is a multi-user app (sign-in required
to reach checkout), so rows are owner-scoped to the authenticated user.

## New Tables

### orders
- `id` (uuid, primary key)
- `user_id` (uuid, not null, defaults to auth.uid()) — owner
- `plan` (text, not null) — starter | pro | team | agency | enterprise
- `cycle` (text, not null) — monthly | yearly
- `amount_cents` (integer, not null) — total in cents
- `currency` (text, not null, default 'usd')
- `status` (text, not null, default 'pending') — pending | paid | failed | refunded
- `payment_method` (jsonb) — last4, brand, exp (no raw PAN, never stored)
- `provider` (text) — stripe | sslcommerz | simulated
- `provider_session_id` (text) — checkout session id
- `metadata` (jsonb, default '{}')
- `created_at` (timestamptz, default now())
- `updated_at` (timestamptz, default now())

### subscriptions
- `id` (uuid, primary key)
- `user_id` (uuid, not null, defaults to auth.uid()) — owner
- `plan` (text, not null)
- `cycle` (text, not null)
- `status` (text, not null, default 'active') — active | canceled | past_due | trialing
- `current_period_end` (timestamptz)
- `cancel_at_period_end` (boolean, default false)
- `order_id` (uuid, references orders.id on delete set null)
- `metadata` (jsonb, default '{}')
- `created_at` (timestamptz, default now())
- `updated_at` (timestamptz, default now())

## Security
- RLS enabled on both tables.
- Owner-scoped CRUD: each authenticated user can only access rows they own.
- `user_id` defaults to `auth.uid()` so inserts that omit it still satisfy the
  WITH CHECK policy.

## Notes
1. We never store raw card numbers — only brand + last4 + exp.
2. `amount_cents` is the source of truth for money; never store floats.
3. Indexes on user_id and status for common query patterns.
4. `updated_at` is maintained by the application; we don't add a trigger here.
*/

CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  plan text NOT NULL,
  cycle text NOT NULL,
  amount_cents integer NOT NULL,
  currency text NOT NULL DEFAULT 'usd',
  status text NOT NULL DEFAULT 'pending',
  payment_method jsonb NOT NULL DEFAULT '{}'::jsonb,
  provider text,
  provider_session_id text,
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_orders" ON orders;
CREATE POLICY "select_own_orders" ON orders FOR SELECT
  TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_orders" ON orders;
CREATE POLICY "insert_own_orders" ON orders FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_orders" ON orders;
CREATE POLICY "update_own_orders" ON orders FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_orders" ON orders;
CREATE POLICY "delete_own_orders" ON orders FOR DELETE
  TO authenticated USING (auth.uid() = user_id);

CREATE INDEX IF NOT EXISTS idx_orders_user_id ON orders (user_id);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders (status);
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders (created_at DESC);

CREATE TABLE IF NOT EXISTS subscriptions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  plan text NOT NULL,
  cycle text NOT NULL,
  status text NOT NULL DEFAULT 'active',
  current_period_end timestamptz,
  cancel_at_period_end boolean NOT NULL DEFAULT false,
  order_id uuid REFERENCES orders(id) ON DELETE SET NULL,
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_subscriptions" ON subscriptions;
CREATE POLICY "select_own_subscriptions" ON subscriptions FOR SELECT
  TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_subscriptions" ON subscriptions;
CREATE POLICY "insert_own_subscriptions" ON subscriptions FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_subscriptions" ON subscriptions;
CREATE POLICY "update_own_subscriptions" ON subscriptions FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_subscriptions" ON subscriptions;
CREATE POLICY "delete_own_subscriptions" ON subscriptions FOR DELETE
  TO authenticated USING (auth.uid() = user_id);

CREATE INDEX IF NOT EXISTS idx_subscriptions_user_id ON subscriptions (user_id);
CREATE INDEX IF NOT EXISTS idx_subscriptions_status ON subscriptions (status);

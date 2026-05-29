-- Create Organizations table (Medspas/Boutiques)
CREATE TABLE organizations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS for organizations
ALTER TABLE organizations ENABLE ROW LEVEL SECURITY;

-- Organization Policies (assuming multi-tenant setup where users belong to an org)
CREATE POLICY "Users can view their own organization." ON organizations
    FOR SELECT USING (
        -- In a real app, you'd link users to orgs. For simplicity, assuming authenticated users can view.
        -- You'd typically use auth.uid() and a join table like user_organizations
        auth.role() = 'authenticated'
    );

-- Create Clients table
CREATE TABLE clients (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    email TEXT,
    phone TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS for clients
ALTER TABLE clients ENABLE ROW LEVEL SECURITY;

-- Clients Policies
CREATE POLICY "Users can view clients in their organization." ON clients
    FOR SELECT USING (
        -- Simplified policy: ensure auth is present. In reality, check if user belongs to organization_id.
        auth.role() = 'authenticated'
    );

CREATE POLICY "Users can insert clients in their organization." ON clients
    FOR INSERT WITH CHECK (
        auth.role() = 'authenticated'
    );

CREATE POLICY "Users can update clients in their organization." ON clients
    FOR UPDATE USING (
        auth.role() = 'authenticated'
    );

CREATE POLICY "Users can delete clients in their organization." ON clients
    FOR DELETE USING (
        auth.role() = 'authenticated'
    );

-- Create Appointments table
CREATE TABLE appointments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
    client_id UUID NOT NULL REFERENCES clients(id) ON DELETE CASCADE,
    appointment_date TIMESTAMP WITH TIME ZONE NOT NULL,
    service_type TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'Scheduled',
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS for appointments
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;

-- Appointments Policies
CREATE POLICY "Users can view appointments in their organization." ON appointments
    FOR SELECT USING (
        auth.role() = 'authenticated'
    );

CREATE POLICY "Users can insert appointments in their organization." ON appointments
    FOR INSERT WITH CHECK (
        auth.role() = 'authenticated'
    );

CREATE POLICY "Users can update appointments in their organization." ON appointments
    FOR UPDATE USING (
        auth.role() = 'authenticated'
    );

CREATE POLICY "Users can delete appointments in their organization." ON appointments
    FOR DELETE USING (
        auth.role() = 'authenticated'
    );

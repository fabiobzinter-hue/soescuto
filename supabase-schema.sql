-- Só Escuto Database Schema
-- Execute this in your Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Enable Row Level Security
ALTER DEFAULT PRIVILEGES REVOKE EXECUTE ON FUNCTIONS FROM PUBLIC;

-- 1. Pacientes table
CREATE TABLE IF NOT EXISTS pacientes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    nome TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    telefone TEXT,
    login_google BOOLEAN DEFAULT FALSE,
    criado_em TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Interações dos pacientes table
CREATE TABLE IF NOT EXISTS interacoes_pacientes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    paciente_id UUID NOT NULL REFERENCES pacientes(id) ON DELETE CASCADE,
    tipo TEXT NOT NULL CHECK (tipo IN ('texto', 'audio')),
    conteudo TEXT NOT NULL,
    resposta_ia TEXT NOT NULL,
    criado_em TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Atividades table (meditações, exercícios guiados)
CREATE TABLE IF NOT EXISTS atividades (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    paciente_id UUID NOT NULL REFERENCES pacientes(id) ON DELETE CASCADE,
    tipo TEXT NOT NULL,
    descricao TEXT NOT NULL,
    link_audio TEXT,
    criado_em TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Encaminhamentos table
CREATE TABLE IF NOT EXISTS encaminhamentos (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    paciente_id UUID NOT NULL REFERENCES pacientes(id) ON DELETE CASCADE,
    profissional_nome TEXT NOT NULL,
    profissional_endereco TEXT NOT NULL,
    profissional_telefone TEXT,
    link_maps TEXT,
    criado_em TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_interacoes_paciente_id ON interacoes_pacientes(paciente_id);
CREATE INDEX IF NOT EXISTS idx_interacoes_criado_em ON interacoes_pacientes(criado_em);
CREATE INDEX IF NOT EXISTS idx_atividades_paciente_id ON atividades(paciente_id);
CREATE INDEX IF NOT EXISTS idx_atividades_tipo ON atividades(tipo);
CREATE INDEX IF NOT EXISTS idx_encaminhamentos_paciente_id ON encaminhamentos(paciente_id);

-- Row Level Security (RLS) policies
ALTER TABLE pacientes ENABLE ROW LEVEL SECURITY;
ALTER TABLE interacoes_pacientes ENABLE ROW LEVEL SECURITY;
ALTER TABLE atividades ENABLE ROW LEVEL SECURITY;
ALTER TABLE encaminhamentos ENABLE ROW LEVEL SECURITY;

-- RLS Policy: Users can only see their own data
CREATE POLICY "Users can view their own profile" ON pacientes
    FOR SELECT USING (auth.uid()::text = id::text);

CREATE POLICY "Users can update their own profile" ON pacientes
    FOR UPDATE USING (auth.uid()::text = id::text);

CREATE POLICY "Users can view their own interactions" ON interacoes_pacientes
    FOR ALL USING (auth.uid()::text = paciente_id::text);

CREATE POLICY "Users can view their own activities" ON atividades
    FOR ALL USING (auth.uid()::text = paciente_id::text);

CREATE POLICY "Users can view their own referrals" ON encaminhamentos
    FOR ALL USING (auth.uid()::text = paciente_id::text);

-- Meditações exemplo serão criadas quando os usuários se cadastrarem
-- Removidas as inserções diretas para evitar erro de foreign key
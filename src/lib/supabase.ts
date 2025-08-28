import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Tipos para as tabelas do banco
export interface Paciente {
  id: string
  nome: string
  email: string
  telefone?: string
  login_google: boolean
  criado_em: string
}

export interface InteracaoPaciente {
  id: string
  paciente_id: string
  tipo: 'texto' | 'audio'
  conteudo: string
  resposta_ia: string
  criado_em: string
}

export interface Atividade {
  id: string
  paciente_id: string
  tipo: string
  descricao: string
  link_audio?: string
  criado_em: string
}

export interface Encaminhamento {
  id: string
  paciente_id: string
  profissional_nome: string
  profissional_endereco: string
  profissional_telefone?: string
  link_maps?: string
  criado_em: string
}
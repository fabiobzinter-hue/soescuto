# Configuração do Google OAuth para Só Escuto

## Problema Identificado
O botão "Continuar com Google" não está funcionando porque o Google OAuth não foi configurado corretamente.

## Passos para Configurar:

### 1. Google Cloud Console
1. Acesse [Google Cloud Console](https://console.cloud.google.com/)
2. Crie um novo projeto ou selecione um existente
3. Ative a API "Google+ API" ou "Google Identity"
4. Vá em "Credentials" > "Create Credentials" > "OAuth 2.0 Client ID"
5. Configure:
   - Application type: **Web application**
   - Authorized JavaScript origins: `http://localhost:3002`
   - Authorized redirect URIs: 
     - `https://myttewooglfjbvbgssp.supabase.co/auth/v1/callback`
     - `http://localhost:3002/auth/callback`

### 2. Supabase Dashboard
1. Acesse [Supabase Dashboard](https://supabase.com/dashboard)
2. Vá para seu projeto: `myttewooglfjbvbgssp`
3. Navegue para **Authentication** > **Providers**
4. Encontre **Google** e configure:
   - **Client ID**: Cole o Client ID do Google Cloud Console
   - **Client Secret**: Cole o Client Secret do Google Cloud Console
   - **Redirect URL**: `https://myttewooglfjbvbgssp.supabase.co/auth/v1/callback`

### 3. Atualizar Variáveis de Ambiente
No arquivo `.env.local`, atualize:
```env
GOOGLE_CLIENT_ID=seu_client_id_aqui
GOOGLE_CLIENT_SECRET=seu_client_secret_aqui
```

## Solução Temporária Implementada
- ✅ Melhor tratamento de erro para Google OAuth
- ✅ Mensagem informativa para usuários
- ✅ Botão visual indicando "em configuração"
- ✅ Fallback para login com email/senha

## Teste
Após configurar, teste:
1. Clique em "Continuar com Google"
2. Deve redirecionar para Google
3. Após autorizar, deve voltar para `/auth/callback`
4. E então redirecionar para `/perfil`

## Status Atual
🔧 **Google OAuth**: Em configuração (requer setup manual)
✅ **Email/Senha**: Funcionando
✅ **Páginas**: Corrigidas (contraste melhorado)
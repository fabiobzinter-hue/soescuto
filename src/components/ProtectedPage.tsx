import { useAuth } from '@/contexts/AuthContext'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import Layout from './Layout'

interface ProtectedPageProps {
  children: React.ReactNode
  requirePayment?: boolean
}

export default function ProtectedPage({ children, requirePayment = false }: ProtectedPageProps) {
  const { user, loading, profile } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading) {
      if (!user) {
        // Usuário não logado - redireciona para login
        router.push('/login?message=Você precisa fazer login para acessar esta área')
        return
      }
      
      if (requirePayment) {
        // Aqui você pode verificar se o usuário pagou o plano
        // Por enquanto, vamos simular que todos os usuários logados têm acesso
        // Em produção, você verificaria no banco se o usuário tem plano ativo
        console.log('Verificando pagamento do plano...')
      }
    }
  }, [user, loading, router, requirePayment])

  if (loading) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Verificando acesso...</p>
          </div>
        </div>
      </Layout>
    )
  }

  if (!user) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md">
              <h2 className="text-xl font-semibold text-red-800 mb-2">Acesso Restrito</h2>
              <p className="text-red-600 mb-4">
                Você precisa fazer login para acessar esta área.
              </p>
              <button
                onClick={() => router.push('/login')}
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
              >
                Fazer Login
              </button>
            </div>
          </div>
        </div>
      </Layout>
    )
  }

  if (requirePayment) {
    // Simulação de verificação de pagamento
    // Em produção, você verificaria se o usuário tem plano ativo
    const hasActivePlan = true // Por enquanto, todos têm acesso
    
    if (!hasActivePlan) {
      return (
        <Layout>
          <div className="min-h-screen flex items-center justify-center">
            <div className="text-center">
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 max-w-md">
                <h2 className="text-xl font-semibold text-yellow-800 mb-2">Plano Necessário</h2>
                <p className="text-yellow-600 mb-4">
                  Para acessar esta funcionalidade, você precisa do plano Só Escuto por apenas R$ 19,90/mês.
                </p>
                <button
                  onClick={() => router.push('/')}
                  className="bg-yellow-600 text-white px-4 py-2 rounded-lg hover:bg-yellow-700 transition-colors"
                >
                  Assinar Plano
                </button>
              </div>
            </div>
          </div>
        </Layout>
      )
    }
  }

  return <>{children}</>
}
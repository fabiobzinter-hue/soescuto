import Layout from '@/components/Layout'
import Button from '@/components/Button'
import { MessageCircle, Heart, Search, Sparkles, Shield, Clock, Users, DollarSign } from 'lucide-react'
import Link from 'next/link'

export default function Home() {
  return (
    <Layout showNavigation={false}>
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <Heart className="h-20 w-20 text-pink-400 mx-auto mb-6 drop-shadow-lg" />
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 bg-clip-text text-transparent mb-8">
              Só Escuto
            </h1>
            <p className="text-2xl sm:text-3xl text-gray-700 mb-8 max-w-4xl mx-auto font-light">
              Sua plataforma de apoio emocional 24/7 💙
            </p>
          </div>
          
          {/* Platform Explanation */}
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 md:p-12 mb-16 shadow-xl border border-pink-100">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                O que é o Só Escuto?
              </h2>
              <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                Somos uma <strong>plataforma de saúde mental</strong> que combina inteligência artificial empática com recursos de bem-estar para oferecer apoio emocional acessível e profissional 24 horas por dia.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              <div className="text-center p-6 bg-pink-50 rounded-2xl">
                <MessageCircle className="h-12 w-12 text-pink-500 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-800 mb-2">IA Empática</h3>
                <p className="text-gray-600 text-sm">Assistente treinada em psicologia positiva para escuta ativa</p>
              </div>
              
              <div className="text-center p-6 bg-blue-50 rounded-2xl">
                <Heart className="h-12 w-12 text-blue-500 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Meditações</h3>
                <p className="text-gray-600 text-sm">Biblioteca de exercícios guiados para ansiedade e relaxamento</p>
              </div>
              
              <div className="text-center p-6 bg-purple-50 rounded-2xl">
                <Search className="h-12 w-12 text-purple-500 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Profissionais</h3>
                <p className="text-gray-600 text-sm">Rede de psicólogos e psiquiatras próximos de você</p>
              </div>
              
              <div className="text-center p-6 bg-green-50 rounded-2xl">
                <Shield className="h-12 w-12 text-green-500 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Segurança</h3>
                <p className="text-gray-600 text-sm">Detecção de emergências com encaminhamento ao CVV 188</p>
              </div>
            </div>
            
            {/* Pricing Section */}
            <div className="bg-gradient-to-r from-pink-100 via-purple-100 to-blue-100 rounded-3xl p-8 md:p-12 text-center">
              <div className="mb-8">
                <DollarSign className="h-16 w-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                  Plano de Lançamento
                </h3>
                <div className="flex items-center justify-center mb-4">
                  <span className="text-6xl md:text-7xl font-bold text-green-600">R$ 19,90</span>
                  <span className="text-2xl text-gray-600 ml-2">/mês</span>
                </div>
                <p className="text-xl text-gray-600 mb-8">
                  Acesso completo à plataforma por um preço especial de lançamento
                </p>
              </div>
              
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="flex items-center text-gray-700">
                  <Clock className="h-5 w-5 text-green-500 mr-3" />
                  <span>Disponível 24/7</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <Users className="h-5 w-5 text-green-500 mr-3" />
                  <span>Rede de profissionais</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <Heart className="h-5 w-5 text-green-500 mr-3" />
                  <span>Meditações ilimitadas</span>
                </div>
              </div>
              
              <p className="text-sm text-gray-500 mb-6">
                * Preço promocional válido para os primeiros 1000 usuários
              </p>
            </div>
          </div>
          
          {/* Call to Action Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Link href="/desabafar" className="group">
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 border border-pink-200 hover:border-pink-300 transition-all duration-300 group-hover:scale-105 group-hover:shadow-lg">
                <MessageCircle className="h-12 w-12 text-pink-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Desabafar</h3>
                <p className="text-gray-600">Compartilhe seus sentimentos em um espaço seguro e acolhedor</p>
              </div>
            </Link>
            
            <Link href="/meditar" className="group">
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 border border-blue-200 hover:border-blue-300 transition-all duration-300 group-hover:scale-105 group-hover:shadow-lg">
                <Heart className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Meditar Agora</h3>
                <p className="text-gray-600">Encontre paz interior com nossas meditações guiadas</p>
              </div>
            </Link>
            
            <Link href="/profissionais" className="group">
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 border border-purple-200 hover:border-purple-300 transition-all duration-300 group-hover:scale-105 group-hover:shadow-lg">
                <Search className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Procurar Profissional</h3>
                <p className="text-gray-600">Encontre psicólogos e psiquiatras próximos de você</p>
              </div>
            </Link>
          </div>
          
          {/* Call to Action */}
          <div className="text-center mb-16">
            <div className="flex flex-col sm:flex-row gap-6 justify-center mb-8">
              <Link href="/login">
                <Button size="lg" className="w-full sm:w-auto bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white px-8 py-4 rounded-2xl text-lg font-semibold shadow-lg hover:shadow-xl transition-all">
                  <Sparkles className="h-6 w-6 mr-3" />
                  Começar Agora - R$ 19,90
                </Button>
              </Link>
              <Link href="/sobre">
                <Button variant="outline" size="lg" className="w-full sm:w-auto border-2 border-gray-300 text-gray-700 hover:bg-gray-50 px-8 py-4 rounded-2xl text-lg font-semibold">
                  Saiba Mais
                </Button>
              </Link>
            </div>
            
            {/* Emergency Notice */}
            <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-6 max-w-md mx-auto">
              <h3 className="text-lg font-semibold text-red-800 mb-2">🚨 Em caso de emergência</h3>
              <p className="text-red-700">
                Se você está pensando em se machucar, procure ajuda imediata:<br />
                <strong>CVV 188</strong> • Disponível 24h • Ligação gratuita
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* How It Works Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-6">
              Como o Só Escuto Cuida de Você
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Uma abordagem integrada que combina tecnologia e humanização para seu bem-estar emocional
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 text-center shadow-lg border border-pink-100 hover:shadow-xl transition-all">
              <div className="bg-pink-100 rounded-full h-20 w-20 flex items-center justify-center mx-auto mb-6">
                <MessageCircle className="h-10 w-10 text-pink-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">1. Escuta Empática</h3>
              <p className="text-gray-600">Nossa IA treinada em psicologia positiva está sempre disponível para ouvir seus desabafos com carinho e compreensão</p>
            </div>
            
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 text-center shadow-lg border border-blue-100 hover:shadow-xl transition-all">
              <div className="bg-blue-100 rounded-full h-20 w-20 flex items-center justify-center mx-auto mb-6">
                <Heart className="h-10 w-10 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">2. Técnicas de Bem-estar</h3>
              <p className="text-gray-600">Receba sugestões personalizadas de exercícios de respiração, meditações e técnicas para gerenciar ansiedade</p>
            </div>
            
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 text-center shadow-lg border border-purple-100 hover:shadow-xl transition-all">
              <div className="bg-purple-100 rounded-full h-20 w-20 flex items-center justify-center mx-auto mb-6">
                <Search className="h-10 w-10 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">3. Rede Profissional</h3>
              <p className="text-gray-600">Quando necessário, conectamos você com psicólogos e psiquiatras qualificados na sua região</p>
            </div>
          </div>
          
          {/* Statistics */}
          <div className="bg-gradient-to-r from-pink-50 via-purple-50 to-blue-50 rounded-3xl p-8 md:p-12">
            <h3 className="text-3xl font-bold text-center text-gray-800 mb-12">
              Por que escolher o Só Escuto?
            </h3>
            <div className="grid md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-pink-600 mb-2">24/7</div>
                <p className="text-gray-600">Disponibilidade total</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-purple-600 mb-2">100%</div>
                <p className="text-gray-600">Confidencial e seguro</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-blue-600 mb-2">R$ 19,90</div>
                <p className="text-gray-600">Preço acessível</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-green-600 mb-2">∞</div>
                <p className="text-gray-600">Conversas ilimitadas</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}

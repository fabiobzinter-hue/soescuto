import React from 'react'
import { Heart, MessageCircle, Search, User, LogOut } from 'lucide-react'
import Link from 'next/link'

interface LayoutProps {
  children: React.ReactNode
  showNavigation?: boolean
}

export default function Layout({ children, showNavigation = true }: LayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-blue-50 to-purple-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-pink-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <Link href="/" className="flex items-center space-x-3 group">
              <div className="bg-gradient-to-r from-pink-300 to-purple-300 p-3 rounded-2xl group-hover:scale-105 transition-all shadow-lg">
                <Heart className="h-6 w-6 text-white" />
              </div>
              <div>
                <span className="text-2xl font-bold text-gray-800">Só Escuto</span>
                <p className="text-sm text-gray-500 -mt-1">Cuidando de você 💙</p>
              </div>
            </Link>
            
            {showNavigation && (
              <nav className="hidden md:flex items-center space-x-1">
                <Link href="/desabafar" className="flex items-center space-x-2 px-4 py-3 rounded-xl text-gray-700 hover:bg-pink-100 hover:text-pink-700 transition-all">
                  <MessageCircle className="h-5 w-5" />
                  <span className="font-medium">Desabafar</span>
                </Link>
                <Link href="/meditar" className="flex items-center space-x-2 px-4 py-3 rounded-xl text-gray-700 hover:bg-blue-100 hover:text-blue-700 transition-all">
                  <Heart className="h-5 w-5" />
                  <span className="font-medium">Meditar</span>
                </Link>
                <Link href="/profissionais" className="flex items-center space-x-2 px-4 py-3 rounded-xl text-gray-700 hover:bg-purple-100 hover:text-purple-700 transition-all">
                  <Search className="h-5 w-5" />
                  <span className="font-medium">Profissionais</span>
                </Link>
                <Link href="/perfil" className="flex items-center space-x-2 px-4 py-3 rounded-xl text-gray-700 hover:bg-green-100 hover:text-green-700 transition-all">
                  <User className="h-5 w-5" />
                  <span className="font-medium">Meu Espaço</span>
                </Link>
              </nav>
            )}
            
            <div className="flex items-center space-x-4">
              <Link href="/login" className="bg-gradient-to-r from-pink-400 to-purple-400 text-white px-6 py-2 rounded-full font-medium hover:shadow-lg transition-all">
                Entrar
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white/70 backdrop-blur-sm border-t border-pink-100 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <Heart className="h-8 w-8 text-pink-400" />
            </div>
            <p className="text-gray-700 text-lg mb-2">
              © 2024 Só Escuto. Cuidando da sua saúde mental com carinho 💙
            </p>
            <p className="text-gray-500 mb-4">
              Plataforma de apoio emocional • Psicologia positiva • Escuta empática
            </p>
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 max-w-md mx-auto">
              <p className="text-red-700 font-medium">
                🆘 Em caso de emergência: CVV 188 (gratuito, 24h)
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
'use client'

import Layout from '@/components/Layout'
import Button from '@/components/Button'
import { User, MessageCircle, Heart, Search, Calendar, Download } from 'lucide-react'
import { useState } from 'react'

interface Interaction {
  id: string
  type: 'texto' | 'audio'
  content: string
  response: string
  date: Date
}

interface Activity {
  id: string
  type: string
  description: string
  date: Date
}

interface Referral {
  id: string
  professionalName: string
  address: string
  phone: string
  date: Date
}

export default function PerfilPage() {
  const [activeTab, setActiveTab] = useState<'interactions' | 'activities' | 'referrals'>('interactions')
  
  // Mock data - in real app, this would come from Supabase
  const userProfile = {
    name: 'Maria',
    email: 'maria@exemplo.com',
    phone: '+55 11 99999-9999',
    joinDate: new Date('2024-01-15')
  }

  const interactions: Interaction[] = [
    {
      id: '1',
      type: 'texto',
      content: 'Estou me sentindo muito ansioso hoje...',
      response: 'Entendo sua ansiedade. É normal se sentir assim às vezes. Vamos respirar juntos?',
      date: new Date('2024-08-28T10:30:00')
    },
    {
      id: '2',
      type: 'audio',
      content: 'Transcrição: Preciso de ajuda para lidar com o estresse do trabalho',
      response: 'O estresse no trabalho é muito comum. Que tal experimentarmos algumas técnicas de relaxamento?',
      date: new Date('2024-08-27T15:45:00')
    }
  ]

  const activities: Activity[] = [
    {
      id: '1',
      type: 'meditação',
      description: 'Respiração Consciente - 5 minutos',
      date: new Date('2024-08-28T11:00:00')
    },
    {
      id: '2',
      type: 'meditação',
      description: 'Alívio da Ansiedade - 10 minutos',
      date: new Date('2024-08-27T16:30:00')
    }
  ]

  const referrals: Referral[] = [
    {
      id: '1',
      professionalName: 'Dra. Maria Silva',
      address: 'Rua das Flores, 123 - Centro, São Paulo',
      phone: '(11) 99999-1234',
      date: new Date('2024-08-26T14:20:00')
    }
  ]

  return (
    <Layout>
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-calm-blue-50 to-calm-teal-50 rounded-2xl p-8 mb-8">
          <div className="flex items-center space-x-4">
            <div className="bg-calm-blue-600 rounded-full p-4">
              <User className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Olá, {userProfile.name}! 👋
              </h1>
              <p className="text-gray-700">
                Bem-vinda ao seu espaço pessoal do Só Escuto
              </p>
              <p className="text-sm text-gray-600">
                Membro desde {userProfile.joinDate.toLocaleDateString('pt-BR')}
              </p>
            </div>
          </div>
        </div>

        {/* Profile Info */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-calm-blue-200 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Informações do Perfil
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nome</label>
              <p className="text-gray-900">{userProfile.name}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <p className="text-gray-900">{userProfile.email}</p>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex space-x-1 bg-white/60 backdrop-blur-sm rounded-xl p-1 mb-8">
          <button
            onClick={() => setActiveTab('interactions')}
            className={`flex-1 flex items-center justify-center px-4 py-3 rounded-lg font-medium transition-all ${
              activeTab === 'interactions'
                ? 'bg-calm-blue-600 text-white'
                : 'text-gray-700 hover:bg-white/80'
            }`}
          >
            <MessageCircle className="h-5 w-5 mr-2" />
            Conversas ({interactions.length})
          </button>
          
          <button
            onClick={() => setActiveTab('activities')}
            className={`flex-1 flex items-center justify-center px-4 py-3 rounded-lg font-medium transition-all ${
              activeTab === 'activities'
                ? 'bg-calm-teal-600 text-white'
                : 'text-gray-700 hover:bg-white/80'
            }`}
          >
            <Heart className="h-5 w-5 mr-2" />
            Atividades ({activities.length})
          </button>
          
          <button
            onClick={() => setActiveTab('referrals')}
            className={`flex-1 flex items-center justify-center px-4 py-3 rounded-lg font-medium transition-all ${
              activeTab === 'referrals'
                ? 'bg-calm-purple-600 text-white'
                : 'text-gray-700 hover:bg-white/80'
            }`}
          >
            <Search className="h-5 w-5 mr-2" />
            Encaminhamentos ({referrals.length})
          </button>
        </div>

        {/* Content Sections */}
        <div className="space-y-6">
          {/* Interactions Tab */}
          {activeTab === 'interactions' && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-semibold text-calm-blue-900">
                  Histórico de Conversas
                </h3>
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Exportar
                </Button>
              </div>
              
              <div className="space-y-4">
                {interactions.map((interaction) => (
                  <div
                    key={interaction.id}
                    className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-calm-blue-200"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center space-x-2">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          interaction.type === 'audio' 
                            ? 'bg-calm-teal-100 text-calm-teal-800'
                            : 'bg-calm-blue-100 text-calm-blue-800'
                        }`}>
                          {interaction.type === 'audio' ? '🎤 Áudio' : '💬 Texto'}
                        </span>
                      </div>
                      <div className="flex items-center text-sm text-calm-blue-600">
                        <Calendar className="h-4 w-4 mr-1" />
                        {interaction.date.toLocaleDateString('pt-BR')} às {interaction.date.toLocaleTimeString('pt-BR', {hour: '2-digit', minute: '2-digit'})}
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <div>
                        <p className="text-sm font-medium text-calm-blue-700 mb-1">Sua mensagem:</p>
                        <p className="text-calm-blue-900 bg-calm-blue-50 p-3 rounded-lg">
                          {interaction.content}
                        </p>
                      </div>
                      
                      <div>
                        <p className="text-sm font-medium text-calm-teal-700 mb-1">Resposta da assistente:</p>
                        <p className="text-calm-blue-900 bg-calm-teal-50 p-3 rounded-lg">
                          {interaction.response}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Activities Tab */}
          {activeTab === 'activities' && (
            <div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">
                Atividades Realizadas
              </h3>
              
              <div className="space-y-4">
                {activities.map((activity) => (
                  <div
                    key={activity.id}
                    className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-calm-teal-200"
                  >
                    <div className="flex justify-between items-center">
                      <div className="flex items-center space-x-3">
                        <Heart className="h-6 w-6 text-calm-teal-600" />
                        <div>
                          <h4 className="font-semibold text-calm-blue-900">
                            {activity.description}
                          </h4>
                          <p className="text-sm text-calm-blue-600">
                            Tipo: {activity.type}
                          </p>
                        </div>
                      </div>
                      <div className="text-sm text-calm-blue-600">
                        {activity.date.toLocaleDateString('pt-BR')}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Referrals Tab */}
          {activeTab === 'referrals' && (
            <div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">
                Profissionais Sugeridos
              </h3>
              
              <div className="space-y-4">
                {referrals.map((referral) => (
                  <div
                    key={referral.id}
                    className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-calm-purple-200"
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex items-start space-x-3">
                        <Search className="h-6 w-6 text-calm-purple-600 mt-1" />
                        <div>
                          <h4 className="font-semibold text-calm-blue-900">
                            {referral.professionalName}
                          </h4>
                          <p className="text-calm-blue-700 mb-1">
                            {referral.address}
                          </p>
                          <p className="text-calm-blue-600">
                            📞 {referral.phone}
                          </p>
                        </div>
                      </div>
                      <div className="text-sm text-calm-blue-600">
                        {referral.date.toLocaleDateString('pt-BR')}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  )
}
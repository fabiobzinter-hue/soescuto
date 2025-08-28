'use client'

import Layout from '@/components/Layout'
import Button from '@/components/Button'
import ProtectedPage from '@/components/ProtectedPage'
import { Play, Pause, Heart, Clock, Sparkles } from 'lucide-react'
import { useState } from 'react'

interface MeditationOption {
  id: string
  title: string
  description: string
  duration: string
  audioUrl: string
  type: 'ansiedade' | 'respiracao' | 'sono' | 'relaxamento'
}

const meditations: MeditationOption[] = [
  {
    id: '1',
    title: 'Respiração Consciente',
    description: 'Uma prática suave para acalmar a mente e conectar-se com o momento presente',
    duration: '5 min',
    audioUrl: '/audio/respiracao-5min.mp3',
    type: 'respiracao'
  },
  {
    id: '2',
    title: 'Alívio da Ansiedade',
    description: 'Técnicas específicas para reduzir a ansiedade e encontrar paz interior',
    duration: '10 min',
    audioUrl: '/audio/ansiedade-10min.mp3',
    type: 'ansiedade'
  },
  {
    id: '3',
    title: 'Relaxamento Profundo',
    description: 'Uma jornada completa de relaxamento para renovar suas energias',
    duration: '15 min',
    audioUrl: '/audio/relaxamento-15min.mp3',
    type: 'relaxamento'
  },
  {
    id: '4',
    title: 'Meditação para Dormir',
    description: 'Prepare-se para uma noite tranquila com esta meditação reconfortante',
    duration: '20 min',
    audioUrl: '/audio/sono-20min.mp3',
    type: 'sono'
  }
]

export default function MeditarPage() {
  const [playingId, setPlayingId] = useState<string | null>(null)
  const [currentAudio, setCurrentAudio] = useState<HTMLAudioElement | null>(null)

  const getColorByType = (type: string) => {
    const colors = {
      respiracao: 'border-blue-300 bg-blue-50',
      ansiedade: 'border-green-300 bg-green-50',
      relaxamento: 'border-purple-300 bg-purple-50',
      sono: 'border-indigo-300 bg-indigo-50'
    }
    return colors[type as keyof typeof colors] || 'border-blue-300 bg-blue-50'
  }

  const getIconByType = (type: string) => {
    const icons = {
      respiracao: '🌬️',
      ansiedade: '🌿',
      relaxamento: '✨',
      sono: '🌙'
    }
    return icons[type as keyof typeof icons] || '💙'
  }

  const handlePlay = (meditation: MeditationOption) => {
    if (currentAudio) {
      currentAudio.pause()
    }

    if (playingId === meditation.id) {
      setPlayingId(null)
      setCurrentAudio(null)
      return
    }

    // Para fins de demonstração, vamos simular o áudio
    console.log(`Playing: ${meditation.title}`)
    setPlayingId(meditation.id)
    
    // Aqui você integraria com um player de áudio real
    // const audio = new Audio(meditation.audioUrl)
    // audio.play()
    // setCurrentAudio(audio)
  }

  return (
    <ProtectedPage requirePayment={true}>
      <Layout>
        <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <Heart className="h-16 w-16 text-pink-500 mx-auto mb-4" />
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Meditações Guiadas
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Encontre um momento de paz e tranquilidade com nossas meditações cuidadosamente preparadas para você 🌿
          </p>
        </div>

        {/* Quick Start Section */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 mb-12 border border-pink-100">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-gray-800 mb-2">
                Como você está se sentindo hoje?
              </h2>
              <p className="text-gray-600">
                Escolha a meditação que mais combina com seu momento atual
              </p>
            </div>
            <Sparkles className="h-12 w-12 text-purple-500" />
          </div>
        </div>

        {/* Meditation Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {meditations.map((meditation) => (
            <div
              key={meditation.id}
              className={`border-2 rounded-2xl p-6 transition-all duration-300 hover:shadow-lg ${getColorByType(meditation.type)}`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{getIconByType(meditation.type)}</span>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800">
                      {meditation.title}
                    </h3>
                    <div className="flex items-center text-gray-600 text-sm">
                      <Clock className="h-4 w-4 mr-1" />
                      {meditation.duration}
                    </div>
                  </div>
                </div>
                
                <button
                  onClick={() => handlePlay(meditation)}
                  className={`p-3 rounded-full transition-all duration-200 ${
                    playingId === meditation.id
                      ? 'bg-purple-600 text-white'
                      : 'bg-white text-purple-600 hover:bg-purple-50'
                  } border-2 border-purple-600`}
                >
                  {playingId === meditation.id ? (
                    <Pause className="h-6 w-6" />
                  ) : (
                    <Play className="h-6 w-6" />
                  )}
                </button>
              </div>
              
              <p className="text-gray-600 mb-4">
                {meditation.description}
              </p>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-700 font-medium">
                  {playingId === meditation.id ? 'Reproduzindo...' : 'Pronto para começar'}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Tips Section */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-blue-200">
          <h3 className="text-2xl font-semibold text-gray-800 mb-4">
            💡 Dicas para uma meditação mais eficaz
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-gray-700 mb-2">Ambiente</h4>
              <p className="text-gray-600 text-sm">
                Encontre um local silencioso e confortável onde você não será interrompido
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-700 mb-2">Postura</h4>
              <p className="text-gray-600 text-sm">
                Sente-se confortavelmente com a coluna ereta, ou deite-se se preferir
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-700 mb-2">Respiração</h4>
              <p className="text-gray-600 text-sm">
                Respire naturalmente e permita-se seguir as orientações da meditação
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-700 mb-2">Paciência</h4>
              <p className="text-gray-600 text-sm">
                Seja gentil consigo mesmo. Não há forma "certa" ou "errada" de meditar
              </p>
            </div>
          </div>
        </div>
        </div>
      </Layout>
    </ProtectedPage>
  )
}
'use client'

import Layout from '@/components/Layout'
import Button from '@/components/Button'
import ProtectedPage from '@/components/ProtectedPage'
import { Send, Mic, MicOff, Heart, AlertTriangle, Phone, Volume2 } from 'lucide-react'
import { useState, useRef } from 'react'
import { EmpatheticAI } from '@/lib/empathetic-ai'
import { AudioTranscriptionService, TranscriptionResult } from '@/lib/audio-transcription'

export default function DesabafarPage() {
  const [message, setMessage] = useState('')
  const [isRecording, setIsRecording] = useState(false)
  const [isTranscribing, setIsTranscribing] = useState(false)
  const [recordingError, setRecordingError] = useState('')
  const audioRecorderRef = useRef<any>(null)
  
  type Message = {
    id: number
    type: 'ai' | 'user'
    content: string
    timestamp: Date
    urgency?: 'low' | 'medium' | 'high' | 'emergency'
    safetyAlert?: boolean
    suggestedActions?: string[]
  }

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      type: 'ai',
      content: 'Olá! Eu sou sua assistente do Só Escuto 💙. Estou aqui para te ouvir com carinho. Como você está se sentindo hoje? Você pode me falar por texto ou usar o botão do microfone para gravar um áudio.',
      timestamp: new Date()
    }
  ])

  const handleSendMessage = async () => {
    if (!message.trim()) return
    
    const userMessage: Message = {
      id: messages.length + 1,
      type: 'user',
      content: message,
      timestamp: new Date()
    }
    
    setMessages(prev => [...prev, userMessage])
    const currentMessage = message
    setMessage('')
    
    // Generate empathetic AI response
    try {
      const aiResponse = EmpatheticAI.generateResponse(currentMessage)
      
      const responseMessage: Message = {
        id: messages.length + 2,
        type: 'ai',
        content: aiResponse.response,
        timestamp: new Date(),
        urgency: aiResponse.urgency_level,
        safetyAlert: aiResponse.safety_alert,
        suggestedActions: aiResponse.suggested_actions
      }
      
      // Small delay to simulate AI thinking
      setTimeout(() => {
        setMessages(prev => [...prev, responseMessage])
      }, 1000)
      
    } catch (error) {
      console.error('Error generating AI response:', error)
      // Fallback response
      const fallbackResponse: Message = {
        id: messages.length + 2,
        type: 'ai',
        content: 'Obrigada por compartilhar isso comigo. Eu escuto você e entendo que pode ser difícil.',
        timestamp: new Date()
      }
      setTimeout(() => {
        setMessages(prev => [...prev, fallbackResponse])
      }, 1000)
    }
  }

  const toggleRecording = async () => {
    setRecordingError('')
    
    if (isRecording) {
      // Stop recording
      setIsRecording(false)
      setIsTranscribing(true)
      
      try {
        if (audioRecorderRef.current) {
          const audioBlob = audioRecorderRef.current.stopRecording()
          
          if (audioBlob) {
            // Fallback to file transcription with OpenAI
            const audioFile = AudioTranscriptionService.blobToFile(audioBlob, 'recording.webm')
            const apiKey = process.env.NEXT_PUBLIC_OPENAI_API_KEY
            
            const result = await AudioTranscriptionService.transcribeAudioFile(audioFile, apiKey)
            
            if (result.error) {
              setRecordingError(result.error)
            } else if (result.text) {
              setMessage(result.text)
            } else {
              setRecordingError('Não foi possível transcrever o áudio')
            }
          }
        }
      } catch (error) {
        console.error('Error in audio transcription:', error)
        setRecordingError('Erro ao processar áudio. Tente novamente.')
      }
      
      setIsTranscribing(false)
    } else {
      // Start recording
      try {
        audioRecorderRef.current = await AudioTranscriptionService.recordAudio()
        await audioRecorderRef.current.startRecording()
        setIsRecording(true)
      } catch (error) {
        console.error('Error starting recording:', error)
        setRecordingError('Não foi possível acessar o microfone. Verifique as permissões.')
      }
    }
  }

  return (
    <ProtectedPage requirePayment={true}>
      <Layout>
        <div className="max-w-4xl mx-auto h-[calc(100vh-140px)] flex flex-col">
        {/* Header */}
        <div className="bg-white/90 backdrop-blur-sm border-b border-pink-200 p-6">
          <div className="flex items-center space-x-3">
            <Heart className="h-8 w-8 text-pink-500" />
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Espaço de Acolhimento</h1>
              <p className="text-gray-600">Você está em um ambiente seguro para se expressar</p>
            </div>
          </div>
        </div>
        
        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gradient-to-b from-white/40 to-white/20">
          {messages.map((msg) => (
            <div key={msg.id}>
              <div className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-xs lg:max-md px-4 py-3 rounded-2xl ${
                  msg.type === 'user'
                    ? 'bg-blue-600 text-white'
                    : 'bg-white/90 text-gray-800 border border-gray-200'
                }`}>
                  <p className="text-sm lg:text-base">{msg.content}</p>
                  <p className={`text-xs mt-1 ${
                    msg.type === 'user' ? 'text-blue-100' : 'text-gray-500'
                  }`}>
                    {msg.timestamp.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
              
              {/* Safety Alert */}
              {msg.safetyAlert && (
                <div className="mt-4 bg-red-50 border-2 border-red-200 rounded-lg p-4">
                  <div className="flex items-start space-x-2">
                    <AlertTriangle className="h-5 w-5 text-red-600 mt-0.5" />
                    <div>
                      <h4 className="text-red-800 font-semibold mb-2">🆘 Recursos de Emergência</h4>
                      <div className="space-y-2">
                        <Button
                          onClick={() => window.open('tel:188', '_self')}
                          variant="secondary"
                          size="sm"
                          className="w-full bg-red-600 hover:bg-red-700 text-white"
                        >
                          <Phone className="h-4 w-4 mr-2" />
                          CVV 188 - Ligação Gratuita 24h
                        </Button>
                        <p className="text-xs text-red-700">
                          Você não está sozinha. Sua vida tem valor. 💙
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              
              {/* Suggested Actions */}
              {msg.suggestedActions && msg.suggestedActions.length > 0 && (
                <div className="mt-3 bg-green-50 border border-green-200 rounded-lg p-3">
                  <h5 className="text-green-800 font-medium mb-2 text-sm">
                    🌿 Sugestões para você:
                  </h5>
                  <ul className="space-y-1">
                    {msg.suggestedActions.map((action, index) => (
                      <li key={index} className="text-xs text-green-700 flex items-center">
                        <span className="mr-2">•</span>
                        {action}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
        
        {/* Input Area */}
        <div className="bg-white/90 backdrop-blur-sm border-t border-gray-200 p-4">
          {recordingError && (
            <div className="mb-3 bg-red-50 border border-red-200 rounded-lg p-3">
              <p className="text-red-700 text-sm">{recordingError}</p>
            </div>
          )}
          
          <div className="flex items-center space-x-3">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder={isTranscribing ? 'Transcrevendo áudio...' : 'Digite sua mensagem...'}
              className="flex-1 px-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
              disabled={isTranscribing}
            />
            
            <button
              onClick={toggleRecording}
              disabled={isTranscribing}
              className={`p-3 rounded-full transition-all ${
                isRecording 
                  ? 'bg-red-500 text-white' 
                  : isTranscribing
                  ? 'bg-gray-400 text-white cursor-not-allowed'
                  : 'bg-purple-600 hover:bg-purple-700 text-white'
              }`}
            >
              {isTranscribing ? (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              ) : isRecording ? (
                <MicOff className="h-5 w-5" />
              ) : (
                <Mic className="h-5 w-5" />
              )}
            </button>
            
            <Button onClick={handleSendMessage} disabled={!message.trim() || isTranscribing}>
              <Send className="h-5 w-5" />
            </Button>
          </div>
          
          <div className="mt-3 text-center">
            <p className="text-xs text-gray-600">
              💙 {isRecording ? 'Gravando... Clique no microfone para parar' : isTranscribing ? 'Processando áudio...' : 'Suas conversas são privadas e seguras.'}
            </p>
          </div>
        </div>
      </div>
    </Layout>
    </ProtectedPage>
  )
}
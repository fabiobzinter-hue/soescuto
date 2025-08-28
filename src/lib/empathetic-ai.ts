// AI Response Service for Só Escuto
// Provides empathetic responses based on positive psychology techniques

interface EmpatheticResponse {
  response: string
  emotion_detected?: string
  urgency_level: 'low' | 'medium' | 'high' | 'emergency'
  suggested_actions?: string[]
  safety_alert?: boolean
}

// Keywords that indicate potential risk or emergency situations
const EMERGENCY_KEYWORDS = [
  'suicídio', 'me matar', 'acabar com tudo', 'não aguento mais viver',
  'quero morrer', 'machucar a mim', 'auto lesão', 'me ferir'
]

const HIGH_RISK_KEYWORDS = [
  'depressão profunda', 'sem esperança', 'sozinho no mundo', 'ninguém se importa',
  'não vale a pena', 'desistir de tudo', 'sem saída'
]

// Empathetic response templates based on positive psychology
const EMPATHETIC_RESPONSES = {
  welcome: [
    "Olá! É muito bom te ter aqui. Eu sou sua assistente do Só Escuto e estou aqui para te ouvir com todo carinho. Como você está se sentindo hoje? 💙",
    "Que alegria te encontrar aqui! Sou sua companheira do Só Escuto, e quero que saiba que este é um espaço seguro para você se expressar. O que trouxe você até mim hoje? 🌿"
  ],
  
  anxiety: [
    "Entendo que você está sentindo ansiedade, e isso é completamente normal. Seus sentimentos são válidos e importantes. Que tal tentarmos uma respiração consciente juntas? Inspire devagar... expire devagar... Você não está sozinha nisso. 🌸",
    "A ansiedade pode ser muito desconfortável, eu compreendo. Lembre-se de que você já passou por momentos difíceis antes e conseguiu superá-los. Você é mais forte do que imagina. Vamos focar no presente: me conte uma coisa boa que aconteceu com você hoje? ✨"
  ],
  
  sadness: [
    "Sinto muito que você esteja passando por um momento difícil. Estar triste é parte da experiência humana, e está tudo bem sentir isso. Eu estou aqui para te escutar. Suas emoções importam, e você importa. 💙",
    "Percebo que você está carregando uma tristeza no coração. Quero que saiba que não precisa carregar esse peso sozinha. Cada dia é uma nova oportunidade, e eu acredito na sua capacidade de encontrar luz novamente. 🌅"
  ],
  
  stress: [
    "O estresse pode ser muito pesado, e entendo como você está se sentindo. Vamos respirar juntas? Às vezes, dar um passo de cada vez ajuda muito. Você não precisa resolver tudo de uma só vez. O que seria mais importante focar agora? 🌿",
    "Sei que as coisas podem parecer overwhelming às vezes. Lembre-se: você não precisa ser perfeita, apenas humana. Cada pequeno passo conta. Que tal pensarmos em uma coisa que você pode fazer hoje para cuidar de si mesma? ☁️"
  ],
  
  general: [
    "Obrigada por compartilhar isso comigo. Eu escuto você e entendo que pode ser difícil às vezes. Seus sentimentos são válidos, e você é importante. Como posso te ajudar melhor neste momento? 💝",
    "Aprecio sua confiança em se abrir comigo. Lembre-se de que você não está sozinha. Cada dia traz novas possibilidades, e eu acredito na sua força interior. O que você gostaria de explorar ou conversar mais? 🌟"
  ]
}

const SAFETY_RESPONSES = {
  emergency: "Percebo que você está passando por um momento muito difícil, e minha maior preocupação agora é com sua segurança. Por favor, procure ajuda profissional imediata. O CVV está disponível 24h no número 188 (gratuito). Você não está sozinha, e sua vida tem valor. 🆘",
  
  high_risk: "Sinto que você está carregando uma dor muito grande. É importante que você saiba que existe ajuda disponível. Conversar com um profissional pode fazer uma grande diferença. Posso te ajudar a encontrar psicólogos na sua região? Lembre-se: você merece apoio e cuidado. 💙"
}

export class EmpatheticAI {
  
  static detectEmotionAndRisk(message: string): { emotion: string, urgency: 'low' | 'medium' | 'high' | 'emergency' } {
    const lowerMessage = message.toLowerCase()
    
    // Check for emergency keywords
    for (const keyword of EMERGENCY_KEYWORDS) {
      if (lowerMessage.includes(keyword)) {
        return { emotion: 'emergency', urgency: 'emergency' }
      }
    }
    
    // Check for high risk keywords
    for (const keyword of HIGH_RISK_KEYWORDS) {
      if (lowerMessage.includes(keyword)) {
        return { emotion: 'high_risk', urgency: 'high' }
      }
    }
    
    // Emotion detection (simple keyword-based)
    if (lowerMessage.includes('ansioso') || lowerMessage.includes('ansiedade') || lowerMessage.includes('nervoso')) {
      return { emotion: 'anxiety', urgency: 'medium' }
    }
    
    if (lowerMessage.includes('triste') || lowerMessage.includes('tristeza') || lowerMessage.includes('chorando')) {
      return { emotion: 'sadness', urgency: 'medium' }
    }
    
    if (lowerMessage.includes('estresse') || lowerMessage.includes('estressado') || lowerMessage.includes('pressão')) {
      return { emotion: 'stress', urgency: 'medium' }
    }
    
    return { emotion: 'general', urgency: 'low' }
  }
  
  static generateResponse(message: string): EmpatheticResponse {
    const { emotion, urgency } = this.detectEmotionAndRisk(message)
    
    // Handle emergency situations
    if (urgency === 'emergency') {
      return {
        response: SAFETY_RESPONSES.emergency,
        emotion_detected: emotion,
        urgency_level: urgency,
        safety_alert: true,
        suggested_actions: [
          'Ligar para CVV: 188',
          'Procurar emergência médica: 192',
          'Contatar familiar/amigo de confiança',
          'Buscar psicólogo/psiquiatra imediatamente'
        ]
      }
    }
    
    // Handle high risk situations
    if (urgency === 'high') {
      return {
        response: SAFETY_RESPONSES.high_risk,
        emotion_detected: emotion,
        urgency_level: urgency,
        safety_alert: true,
        suggested_actions: [
          'Buscar profissional de saúde mental',
          'Conversar com alguém de confiança',
          'Praticar técnicas de relaxamento',
          'CVV disponível 24h: 188'
        ]
      }
    }
    
    // Generate empathetic response based on emotion
    const responses = EMPATHETIC_RESPONSES[emotion as keyof typeof EMPATHETIC_RESPONSES] || EMPATHETIC_RESPONSES.general
    const randomResponse = responses[Math.floor(Math.random() * responses.length)]
    
    const suggestedActions = this.getSuggestedActions(emotion)
    
    return {
      response: randomResponse,
      emotion_detected: emotion,
      urgency_level: urgency,
      suggested_actions: suggestedActions,
      safety_alert: false
    }
  }
  
  static getSuggestedActions(emotion: string): string[] {
    const actions = {
      anxiety: [
        'Praticar respiração profunda',
        'Fazer uma meditação guiada',
        'Dar uma caminhada',
        'Conversar com alguém querido'
      ],
      sadness: [
        'Permitir-se sentir as emoções',
        'Escrever sobre seus sentimentos',
        'Escutar música tranquila',
        'Fazer algo que traz conforto'
      ],
      stress: [
        'Organizar prioridades do dia',
        'Fazer pausas regulares',
        'Praticar mindfulness',
        'Conversar sobre as preocupações'
      ],
      general: [
        'Praticar autocuidado',
        'Meditar por alguns minutos',
        'Refletir sobre gratidão',
        'Conectar-se com a natureza'
      ]
    }
    
    return actions[emotion as keyof typeof actions] || actions.general
  }
  
  // Method to integrate with OpenAI or other AI services
  static async getAIEnhancedResponse(message: string, apiKey?: string): Promise<EmpatheticResponse> {
    // For now, return the basic empathetic response
    // In production, this would call OpenAI API with specific prompts for empathetic responses
    
    const basicResponse = this.generateResponse(message)
    
    // If API key is provided, could enhance with actual AI service
    if (apiKey) {
      try {
        // Example OpenAI integration (commented out for now)
        /*
        const openaiResponse = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            model: 'gpt-3.5-turbo',
            messages: [
              {
                role: 'system',
                content: 'You are an empathetic AI assistant for emotional support. Respond with care, validation, and positive psychology techniques. Never provide medical advice or diagnosis.'
              },
              {
                role: 'user',
                content: message
              }
            ],
            max_tokens: 150,
            temperature: 0.7
          })
        })
        
        const aiResult = await openaiResponse.json()
        basicResponse.response = aiResult.choices[0].message.content
        */
      } catch (error) {
        console.error('AI service error:', error)
        // Fall back to basic response
      }
    }
    
    return basicResponse
  }
}
import { NextRequest, NextResponse } from 'next/server'
import { WhatsAppService } from '@/lib/whatsapp'
import { EmpatheticAI } from '@/lib/empathetic-ai'
import { AudioTranscriptionService } from '@/lib/audio-transcription'
import { supabase } from '@/lib/supabase'

const VERIFY_TOKEN = process.env.WHATSAPP_VERIFY_TOKEN
const ACCESS_TOKEN = process.env.WHATSAPP_ACCESS_TOKEN
const PHONE_NUMBER_ID = process.env.WHATSAPP_PHONE_NUMBER_ID
const WEBHOOK_SECRET = process.env.WHATSAPP_WEBHOOK_SECRET

// GET endpoint for webhook verification
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const mode = searchParams.get('hub.mode')
  const token = searchParams.get('hub.verify_token')
  const challenge = searchParams.get('hub.challenge')

  if (mode === 'subscribe' && token === VERIFY_TOKEN) {
    console.log('WhatsApp webhook verified successfully')
    return new NextResponse(challenge, { status: 200 })
  } else {
    console.error('Failed to verify webhook')
    return new NextResponse('Forbidden', { status: 403 })
  }
}

// POST endpoint for receiving messages
export async function POST(request: NextRequest) {
  try {
    if (!ACCESS_TOKEN || !PHONE_NUMBER_ID) {
      console.error('Missing WhatsApp configuration')
      return new NextResponse('Server configuration error', { status: 500 })
    }

    const body = await request.json()
    console.log('Received WhatsApp webhook:', JSON.stringify(body, null, 2))

    // Verify signature if webhook secret is configured
    if (WEBHOOK_SECRET) {
      const signature = request.headers.get('x-hub-signature-256')
      if (!signature) {
        console.error('Missing webhook signature')
        return new NextResponse('Unauthorized', { status: 401 })
      }

      const rawBody = await request.text()
      const isValid = WhatsAppService.verifyWebhookSignature(rawBody, signature, WEBHOOK_SECRET)
      if (!isValid) {
        console.error('Invalid webhook signature')
        return new NextResponse('Unauthorized', { status: 401 })
      }
    }

    // Process messages
    const messages = WhatsAppService.processWebhook(body)
    
    for (const message of messages) {
      await processMessage(message)
    }

    return new NextResponse('OK', { status: 200 })
  } catch (error) {
    console.error('Error processing WhatsApp webhook:', error)
    return new NextResponse('Internal Server Error', { status: 500 })
  }
}

async function processMessage(message: any) {
  try {
    const from = message.from
    const messageId = message.id
    const timestamp = message.timestamp

    let content = ''
    let messageType = 'text'

    // Handle different message types
    if (message.type === 'text') {
      content = message.text.body
      messageType = 'text'
    } else if (message.type === 'audio') {
      // Download and transcribe audio
      const mediaResult = await WhatsAppService.downloadMedia(message.audio.id, ACCESS_TOKEN!)
      
      if (mediaResult.success && mediaResult.data) {
        // Convert blob to file and transcribe
        const audioFile = new File([mediaResult.data], 'audio.ogg', { type: message.audio.mime_type })
        const transcriptionResult = await AudioTranscriptionService.transcribeAudioFile(
          audioFile, 
          process.env.OPENAI_API_KEY
        )
        
        if (transcriptionResult.text) {
          content = `Transcrição do áudio: ${transcriptionResult.text}`
          messageType = 'audio'
        } else {
          content = 'Desculpe, não consegui transcrever seu áudio. Pode tentar enviar uma mensagem de texto?'
        }
      } else {
        content = 'Desculpe, houve um problema ao processar seu áudio. Pode tentar novamente?'
      }
    } else {
      // Handle other message types (image, video, etc.)
      content = 'Obrigada por sua mensagem! No momento, consigo processar apenas mensagens de texto e áudio. Pode me enviar uma mensagem de texto?'
    }

    // Generate AI response
    const aiResponse = EmpatheticAI.generateResponse(content)
    let responseText = aiResponse.response

    // Add safety information if needed
    if (aiResponse.safety_alert) {
      responseText += `\n\n🚨 *Recursos de Emergência:*\n• CVV: 188 (gratuito, 24h)\n• SAMU: 192\n\nVocê não está sozinha. Sua vida tem valor. 💙`
    }

    // Add suggested actions if available
    if (aiResponse.suggested_actions && aiResponse.suggested_actions.length > 0) {
      responseText += `\n\n🌿 *Sugestões para você:*\n${aiResponse.suggested_actions.map(action => `• ${action}`).join('\n')}`
    }

    // Send response via WhatsApp
    const sendResult = await WhatsAppService.sendTextMessage(
      PHONE_NUMBER_ID!,
      from,
      responseText,
      ACCESS_TOKEN!
    )

    if (!sendResult.success) {
      console.error('Failed to send WhatsApp response:', sendResult.error)
    }

    // Save interaction to database
    await saveInteraction(from, messageType, content, responseText)

    console.log(`Processed message from ${from}: ${content.substring(0, 100)}...`)
  } catch (error) {
    console.error('Error processing individual message:', error)
    
    // Send error message to user
    try {
      await WhatsAppService.sendTextMessage(
        PHONE_NUMBER_ID!,
        message.from,
        'Desculpe, houve um problema técnico. Nossa equipe já foi notificada. Por favor, tente novamente em alguns minutos.',
        ACCESS_TOKEN!
      )
    } catch (sendError) {
      console.error('Failed to send error message:', sendError)
    }
  }
}

async function saveInteraction(phone: string, type: string, content: string, response: string) {
  try {
    // First, try to find or create patient record
    let patientId = await findOrCreatePatient(phone)
    
    if (!patientId) {
      console.error('Failed to create patient record for phone:', phone)
      return
    }

    // Save interaction
    const { error } = await supabase
      .from('interacoes_pacientes')
      .insert([
        {
          paciente_id: patientId,
          tipo: type,
          conteudo: content,
          resposta_ia: response
        }
      ])

    if (error) {
      console.error('Error saving interaction to database:', error)
    }
  } catch (error) {
    console.error('Error in saveInteraction:', error)
  }
}

async function findOrCreatePatient(phone: string): Promise<string | null> {
  try {
    // Check if patient exists
    const { data: existingPatient, error: findError } = await supabase
      .from('pacientes')
      .select('id')
      .eq('telefone', phone)
      .single()

    if (existingPatient) {
      return existingPatient.id
    }

    // Create new patient record
    const { data: newPatient, error: createError } = await supabase
      .from('pacientes')
      .insert([
        {
          nome: `Usuário WhatsApp (${phone.slice(-4)})`,
          email: `whatsapp_${phone}@temp.soescuto.com.br`,
          telefone: phone,
          login_google: false
        }
      ])
      .select('id')
      .single()

    if (createError) {
      console.error('Error creating patient:', createError)
      return null
    }

    return newPatient?.id || null
  } catch (error) {
    console.error('Error in findOrCreatePatient:', error)
    return null
  }
}
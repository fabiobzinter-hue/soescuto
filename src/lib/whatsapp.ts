// WhatsApp Business API Integration for Só Escuto

interface WhatsAppMessage {
  from: string
  id: string
  timestamp: string
  type: 'text' | 'audio' | 'image' | 'video'
  text?: {
    body: string
  }
  audio?: {
    id: string
    mime_type: string
  }
  image?: {
    id: string
    mime_type: string
    caption?: string
  }
}

interface WhatsAppWebhookBody {
  object: string
  entry: Array<{
    id: string
    changes: Array<{
      value: {
        messaging_product: string
        metadata: {
          display_phone_number: string
          phone_number_id: string
        }
        messages?: WhatsAppMessage[]
        statuses?: Array<{
          id: string
          status: string
          timestamp: string
          recipient_id: string
        }>
      }
      field: string
    }>
  }>
}

export class WhatsAppService {
  private static readonly API_VERSION = 'v18.0'
  private static readonly BASE_URL = 'https://graph.facebook.com'

  // Send text message
  static async sendTextMessage(
    phoneNumberId: string,
    to: string,
    message: string,
    accessToken: string
  ): Promise<{ success: boolean; error?: string }> {
    try {
      const response = await fetch(
        `${this.BASE_URL}/${this.API_VERSION}/${phoneNumberId}/messages`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            messaging_product: 'whatsapp',
            recipient_type: 'individual',
            to: to,
            type: 'text',
            text: {
              preview_url: false,
              body: message
            }
          })
        }
      )

      if (!response.ok) {
        const errorData = await response.json()
        return { success: false, error: errorData.error?.message || 'Failed to send message' }
      }

      return { success: true }
    } catch (error) {
      console.error('Error sending WhatsApp message:', error)
      return { success: false, error: 'Network error' }
    }
  }

  // Send template message
  static async sendTemplateMessage(
    phoneNumberId: string,
    to: string,
    templateName: string,
    languageCode: string,
    accessToken: string,
    parameters?: string[]
  ): Promise<{ success: boolean; error?: string }> {
    try {
      const components = parameters ? [{
        type: 'body',
        parameters: parameters.map(param => ({ type: 'text', text: param }))
      }] : []

      const response = await fetch(
        `${this.BASE_URL}/${this.API_VERSION}/${phoneNumberId}/messages`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            messaging_product: 'whatsapp',
            recipient_type: 'individual',
            to: to,
            type: 'template',
            template: {
              name: templateName,
              language: {
                code: languageCode
              },
              components: components
            }
          })
        }
      )

      if (!response.ok) {
        const errorData = await response.json()
        return { success: false, error: errorData.error?.message || 'Failed to send template' }
      }

      return { success: true }
    } catch (error) {
      console.error('Error sending WhatsApp template:', error)
      return { success: false, error: 'Network error' }
    }
  }

  // Download media file
  static async downloadMedia(
    mediaId: string,
    accessToken: string
  ): Promise<{ success: boolean; data?: Blob; error?: string }> {
    try {
      // First, get the media URL
      const mediaResponse = await fetch(
        `${this.BASE_URL}/${this.API_VERSION}/${mediaId}`,
        {
          headers: {
            'Authorization': `Bearer ${accessToken}`,
          }
        }
      )

      if (!mediaResponse.ok) {
        return { success: false, error: 'Failed to get media URL' }
      }

      const mediaData = await mediaResponse.json()
      const mediaUrl = mediaData.url

      // Download the actual media file
      const fileResponse = await fetch(mediaUrl, {
        headers: {
          'Authorization': `Bearer ${accessToken}`,
        }
      })

      if (!fileResponse.ok) {
        return { success: false, error: 'Failed to download media' }
      }

      const blob = await fileResponse.blob()
      return { success: true, data: blob }
    } catch (error) {
      console.error('Error downloading media:', error)
      return { success: false, error: 'Network error' }
    }
  }

  // Process incoming webhook
  static processWebhook(body: WhatsAppWebhookBody): WhatsAppMessage[] {
    const messages: WhatsAppMessage[] = []

    for (const entry of body.entry) {
      for (const change of entry.changes) {
        if (change.value.messages) {
          messages.push(...change.value.messages)
        }
      }
    }

    return messages
  }

  // Verify webhook signature (security)
  static verifyWebhookSignature(
    payload: string,
    signature: string,
    secret: string
  ): boolean {
    try {
      const crypto = require('crypto')
      const expectedSignature = crypto
        .createHmac('sha256', secret)
        .update(payload, 'utf8')
        .digest('hex')

      return crypto.timingSafeEqual(
        Buffer.from(signature),
        Buffer.from(`sha256=${expectedSignature}`)
      )
    } catch (error) {
      console.error('Error verifying webhook signature:', error)
      return false
    }
  }

  // Format message for Só Escuto welcome
  static getWelcomeMessage(): string {
    return `Olá! Eu sou sua assistente do projeto Só Escuto 💙.

Estou aqui para te ouvir, acolher e compartilhar momentos de calma. Você pode desabafar comigo por mensagem ou áudio.

Se quiser, também posso te guiar em meditações para aliviar a ansiedade 🌿.
E, quando for necessário, posso te ajudar a encontrar psicólogos ou psiquiatras próximos de você.

👉 O que você gostaria de fazer agora: desabafar, meditar ou procurar ajuda profissional?`
  }

  // Quick reply buttons for menu options
  static getMenuButtons() {
    return {
      type: 'interactive',
      interactive: {
        type: 'button',
        body: {
          text: this.getWelcomeMessage()
        },
        action: {
          buttons: [
            {
              type: 'reply',
              reply: {
                id: 'desabafar',
                title: '💬 Desabafar'
              }
            },
            {
              type: 'reply',
              reply: {
                id: 'meditar',
                title: '🧘‍♀️ Meditar'
              }
            },
            {
              type: 'reply',
              reply: {
                id: 'psicologos',
                title: '🔍 Profissionais'
              }
            }
          ]
        }
      }
    }
  }
}

// Types for database integration
export interface WhatsAppInteraction {
  id: string
  patient_phone: string
  message_type: 'text' | 'audio' | 'image'
  content: string
  ai_response: string
  timestamp: Date
  processed: boolean
}
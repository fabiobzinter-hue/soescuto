// Audio Transcription Service for Só Escuto

export interface TranscriptionResult {
  text: string
  confidence?: number
  error?: string
}

export class AudioTranscriptionService {
  
  // Web Speech API for real-time transcription (Chrome/Edge)
  static async transcribeWithWebSpeechAPI(): Promise<{
    startRecording: () => void
    stopRecording: () => void
    onResult: (callback: (result: TranscriptionResult) => void) => void
    onError: (callback: (error: string) => void) => void
  }> {
    
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      throw new Error('Speech recognition not supported in this browser')
    }

    // @ts-ignore
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    const recognition = new SpeechRecognition()
    
    recognition.continuous = true
    recognition.interimResults = true
    recognition.lang = 'pt-BR'
    recognition.maxAlternatives = 1

    let onResultCallback: ((result: TranscriptionResult) => void) | null = null
    let onErrorCallback: ((error: string) => void) | null = null

    recognition.onresult = (event) => {
      let finalTranscript = ''
      let interimTranscript = ''

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript
        const confidence = event.results[i][0].confidence

        if (event.results[i].isFinal) {
          finalTranscript += transcript
        } else {
          interimTranscript += transcript
        }
      }

      if (finalTranscript && onResultCallback) {
        onResultCallback({
          text: finalTranscript.trim(),
          confidence: event.results[event.results.length - 1][0].confidence
        })
      }
    }

    recognition.onerror = (event) => {
      if (onErrorCallback) {
        onErrorCallback(`Erro na transcrição: ${event.error}`)
      }
    }

    recognition.onend = () => {
      console.log('Speech recognition ended')
    }

    return {
      startRecording: () => {
        try {
          recognition.start()
        } catch (error) {
          console.error('Error starting recognition:', error)
        }
      },
      stopRecording: () => {
        try {
          recognition.stop()
        } catch (error) {
          console.error('Error stopping recognition:', error)
        }
      },
      onResult: (callback) => {
        onResultCallback = callback
      },
      onError: (callback) => {
        onErrorCallback = callback
      }
    }
  }

  // OpenAI Whisper API for file transcription
  static async transcribeAudioFile(audioFile: File, apiKey?: string): Promise<TranscriptionResult> {
    try {
      if (!apiKey) {
        return {
          text: '',
          error: 'OpenAI API key not provided'
        }
      }

      const formData = new FormData()
      formData.append('file', audioFile)
      formData.append('model', 'whisper-1')
      formData.append('language', 'pt')
      formData.append('response_format', 'json')

      const response = await fetch('https://api.openai.com/v1/audio/transcriptions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
        },
        body: formData
      })

      if (!response.ok) {
        throw new Error(`OpenAI API error: ${response.status}`)
      }

      const result = await response.json()
      
      return {
        text: result.text || '',
        confidence: 1.0 // OpenAI doesn't provide confidence scores
      }
    } catch (error) {
      console.error('Error transcribing audio file:', error)
      return {
        text: '',
        error: `Erro na transcrição: ${error instanceof Error ? error.message : 'Erro desconhecido'}`
      }
    }
  }

  // Record audio from microphone
  static async recordAudio(): Promise<{
    startRecording: () => Promise<void>
    stopRecording: () => Blob | null
    isRecording: boolean
  }> {
    let mediaRecorder: MediaRecorder | null = null
    let audioChunks: Blob[] = []
    let isRecording = false

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          sampleRate: 44100
        }
      })

      return {
        startRecording: async () => {
          audioChunks = []
          mediaRecorder = new MediaRecorder(stream, {
            mimeType: 'audio/webm;codecs=opus'
          })
          
          mediaRecorder.ondataavailable = (event) => {
            if (event.data.size > 0) {
              audioChunks.push(event.data)
            }
          }

          mediaRecorder.start(1000) // Collect data every second
          isRecording = true
        },
        
        stopRecording: () => {
          if (mediaRecorder && isRecording) {
            mediaRecorder.stop()
            stream.getTracks().forEach(track => track.stop())
            isRecording = false
            
            return new Blob(audioChunks, { type: 'audio/webm' })
          }
          return null
        },
        
        get isRecording() {
          return isRecording
        }
      }
    } catch (error) {
      console.error('Error accessing microphone:', error)
      throw new Error('Não foi possível acessar o microfone')
    }
  }

  // Convert Blob to File for API upload
  static blobToFile(blob: Blob, filename: string): File {
    return new File([blob], filename, { type: blob.type })
  }

  // Check browser support for various features
  static getBrowserSupport() {
    return {
      webSpeechAPI: 'webkitSpeechRecognition' in window || 'SpeechRecognition' in window,
      mediaRecorder: 'MediaRecorder' in window,
      getUserMedia: navigator.mediaDevices && navigator.mediaDevices.getUserMedia
    }
  }

  // Main transcription method that tries different approaches
  static async transcribeAudio(options: {
    useRealTime?: boolean
    audioFile?: File
    apiKey?: string
  }): Promise<TranscriptionResult> {
    
    const support = this.getBrowserSupport()

    // If real-time is requested and supported
    if (options.useRealTime && support.webSpeechAPI) {
      try {
        const speechAPI = await this.transcribeWithWebSpeechAPI()
        
        return new Promise((resolve, reject) => {
          let hasResult = false
          
          speechAPI.onResult((result) => {
            if (!hasResult && result.text.trim()) {
              hasResult = true
              speechAPI.stopRecording()
              resolve(result)
            }
          })
          
          speechAPI.onError((error) => {
            if (!hasResult) {
              hasResult = true
              reject(new Error(error))
            }
          })
          
          speechAPI.startRecording()
          
          // Timeout after 30 seconds
          setTimeout(() => {
            if (!hasResult) {
              hasResult = true
              speechAPI.stopRecording()
              reject(new Error('Timeout na transcrição'))
            }
          }, 30000)
        })
      } catch (error) {
        console.error('Web Speech API failed:', error)
      }
    }

    // If audio file is provided, use file transcription
    if (options.audioFile) {
      return await this.transcribeAudioFile(options.audioFile, options.apiKey)
    }

    return {
      text: '',
      error: 'Nenhum método de transcrição disponível'
    }
  }
}
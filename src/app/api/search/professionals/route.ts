import { NextRequest, NextResponse } from 'next/server'

const SERPAPI_KEY = process.env.SERPAPI_KEY

interface SerpAPIResult {
  position: number
  title: string
  address: string
  phone?: string
  rating?: number
  hours?: string
  website?: string
  place_id?: string
}

interface SerpAPIResponse {
  local_results?: SerpAPIResult[]
  error?: string
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const city = searchParams.get('city')
    const neighborhood = searchParams.get('neighborhood')
    
    if (!city) {
      return NextResponse.json(
        { error: 'Cidade é obrigatória' },
        { status: 400 }
      )
    }

    if (!SERPAPI_KEY) {
      return NextResponse.json(
        { error: 'Chave da SerpAPI não configurada' },
        { status: 500 }
      )
    }

    // Construir a query de busca
    let query = `psicólogo OR psiquiatra ${city}`
    if (neighborhood) {
      query += ` ${neighborhood}`
    }

    // Fazer a requisição para a SerpAPI
    const serpApiUrl = new URL('https://serpapi.com/search')
    serpApiUrl.searchParams.set('api_key', SERPAPI_KEY)
    serpApiUrl.searchParams.set('engine', 'google_maps')
    serpApiUrl.searchParams.set('q', query)
    serpApiUrl.searchParams.set('ll', '@-23.5505,-46.6333,15z') // São Paulo como centro (pode ser modificado)
    serpApiUrl.searchParams.set('type', 'search')
    serpApiUrl.searchParams.set('hl', 'pt')
    serpApiUrl.searchParams.set('gl', 'br')

    console.log('Fazendo busca na SerpAPI:', serpApiUrl.toString())

    const response = await fetch(serpApiUrl.toString(), {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    })

    if (!response.ok) {
      console.error('Erro na resposta da SerpAPI:', response.status, response.statusText)
      return NextResponse.json(
        { error: 'Erro na busca de profissionais' },
        { status: 500 }
      )
    }

    const data: SerpAPIResponse = await response.json()
    
    if (data.error) {
      console.error('Erro da SerpAPI:', data.error)
      return NextResponse.json(
        { error: 'Erro na busca de profissionais' },
        { status: 500 }
      )
    }

    // Processar os resultados
    const professionals = (data.local_results || []).map((result, index) => ({
      id: result.place_id || `professional_${index}`,
      name: result.title || 'Nome não disponível',
      specialty: 'Profissional de Saúde Mental',
      address: result.address || 'Endereço não disponível',
      phone: result.phone || 'Telefone não disponível',
      rating: result.rating || 0,
      distance: 'Calcular distância',
      availability: 'Consulte disponibilidade',
      price: 'Consulte valores',
      mapLink: result.website || `https://maps.google.com/search/${encodeURIComponent(result.title || '')}`
    }))

    return NextResponse.json({
      success: true,
      professionals,
      total: professionals.length,
      query: {
        city,
        neighborhood,
        searchTerm: query
      }
    })

  } catch (error) {
    console.error('Erro na busca de profissionais:', error)
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    )
  }
}
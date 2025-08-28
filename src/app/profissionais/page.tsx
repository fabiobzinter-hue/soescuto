'use client'

import Layout from '@/components/Layout'
import Button from '@/components/Button'
import { Search, MapPin, Phone, Clock, Star, Navigation } from 'lucide-react'
import { useState } from 'react'

interface Professional {
  id: string
  name: string
  specialty: string
  address: string
  phone: string
  rating: number
  distance: string
  availability: string
  price: string
  mapLink: string
}

export default function ProfissionaisPage() {
  const [searchCity, setSearchCity] = useState('')
  const [searchNeighborhood, setSearchNeighborhood] = useState('')
  const [professionals, setProfessionals] = useState<Professional[]>([])
  const [isSearching, setIsSearching] = useState(false)

  const handleSearch = async () => {
    if (!searchCity.trim()) return

    setIsSearching(true)
    
    try {
      const params = new URLSearchParams({
        city: searchCity
      })
      
      if (searchNeighborhood.trim()) {
        params.append('neighborhood', searchNeighborhood)
      }

      const response = await fetch(`/api/search/professionals?${params}`)
      const data = await response.json()
      
      if (data.success) {
        setProfessionals(data.professionals)
      } else {
        console.error('Erro na busca:', data.error)
        // Fallback para dados mockados se a API falhar
        const mockResults: Professional[] = [
          {
            id: '1',
            name: 'Dra. Maria Silva',
            specialty: 'Psicóloga Clínica - CRP 12345',
            address: `Rua das Flores, 123 - ${searchNeighborhood || 'Centro'}, ${searchCity}`,
            phone: '(11) 99999-1234',
            rating: 4.8,
            distance: '1.2 km',
            availability: 'Disponível hoje',
            price: 'R$ 120-150',
            mapLink: 'https://maps.google.com/search/psicóloga+maria+silva'
          },
          {
            id: '2',
            name: 'Dr. João Santos',
            specialty: 'Psiquiatra - CRM 54321',
            address: `Av. Principal, 456 - ${searchNeighborhood || 'Centro'}, ${searchCity}`,
            phone: '(11) 99999-5678',
            rating: 4.6,
            distance: '2.1 km',
            availability: 'Próxima vaga: amanhã',
            price: 'R$ 200-250',
            mapLink: 'https://maps.google.com/search/psiquiatra+joão+santos'
          },
          {
            id: '3',
            name: 'Dra. Ana Costa',
            specialty: 'Psicóloga - Terapia Cognitiva',
            address: `Rua da Paz, 789 - ${searchNeighborhood || 'Centro'}, ${searchCity}`,
            phone: '(11) 99999-9012',
            rating: 4.9,
            distance: '3.5 km',
            availability: 'Disponível esta semana',
            price: 'R$ 100-130',
            mapLink: 'https://maps.google.com/search/psicóloga+ana+costa'
          }
        ]
        setProfessionals(mockResults)
      }
    } catch (error) {
      console.error('Erro na requisição:', error)
      // Fallback para dados mockados em caso de erro
      const mockResults: Professional[] = [
        {
          id: '1',
          name: 'Dra. Maria Silva',
          specialty: 'Psicóloga Clínica - CRP 12345',
          address: `Rua das Flores, 123 - ${searchNeighborhood || 'Centro'}, ${searchCity}`,
          phone: '(11) 99999-1234',
          rating: 4.8,
          distance: '1.2 km',
          availability: 'Disponível hoje',
          price: 'R$ 120-150',
          mapLink: 'https://maps.google.com/search/psicóloga+maria+silva'
        }
      ]
      setProfessionals(mockResults)
    }
    
    setIsSearching(false)
  }

  return (
    <Layout>
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <Search className="h-16 w-16 text-calm-purple-600 mx-auto mb-4" />
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Encontrar Profissional
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Conectamos você com psicólogos e psiquiatras qualificados na sua região 🔍
          </p>
        </div>

        {/* Search Form */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-calm-purple-200 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">
            Buscar Profissionais
          </h2>
          
          <div className="grid md:grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">
                Cidade *
              </label>
              <input
                type="text"
                value={searchCity}
                onChange={(e) => setSearchCity(e.target.value)}
                placeholder="Ex: São Paulo, Rio de Janeiro..."
                className="w-full px-4 py-3 border border-calm-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-calm-purple-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">
                Bairro (opcional)
              </label>
              <input
                type="text"
                value={searchNeighborhood}
                onChange={(e) => setSearchNeighborhood(e.target.value)}
                placeholder="Ex: Centro, Vila Madalena..."
                className="w-full px-4 py-3 border border-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
          </div>
          
          <Button 
            onClick={handleSearch}
            disabled={!searchCity.trim() || isSearching}
            size="lg"
            className="w-full md:w-auto"
          >
            {isSearching ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                Buscando...
              </>
            ) : (
              <>
                <Search className="h-5 w-5 mr-2" />
                Buscar Profissionais
              </>
            )}
          </Button>
        </div>

        {/* Results */}
        {professionals.length > 0 && (
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-gray-900">
              Profissionais encontrados ({professionals.length})
            </h3>
            
            {professionals.map((professional) => (
              <div
                key={professional.id}
                className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-calm-blue-200 hover:border-calm-purple-300 transition-all duration-300"
              >
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                  <div className="flex-1">
                    <div className="flex items-center mb-2">
                      <h4 className="text-xl font-semibold text-gray-900 mr-3">
                        {professional.name}
                      </h4>
                      <div className="flex items-center">
                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                        <span className="text-sm text-gray-700 ml-1">
                          {professional.rating}
                        </span>
                      </div>
                    </div>
                    
                    <p className="text-purple-600 font-medium mb-2">
                      {professional.specialty}
                    </p>
                    
                    <div className="space-y-1 text-sm text-gray-700">
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-2" />
                        {professional.address}
                        <span className="ml-2 text-gray-600">({professional.distance})</span>
                      </div>
                      
                      <div className="flex items-center">
                        <Phone className="h-4 w-4 mr-2" />
                        {professional.phone}
                      </div>
                      
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-2" />
                        {professional.availability}
                      </div>
                    </div>
                    
                    <div className="mt-3">
                      <span className="inline-block bg-calm-teal-100 text-calm-teal-800 px-3 py-1 rounded-full text-sm font-medium">
                        {professional.price}
                      </span>
                    </div>
                  </div>
                  
                  <div className="mt-4 lg:mt-0 lg:ml-6 flex flex-col space-y-2">
                    <Button
                      onClick={() => window.open(professional.mapLink, '_blank')}
                      variant="outline"
                      size="sm"
                      className="w-full lg:w-auto"
                    >
                      <Navigation className="h-4 w-4 mr-2" />
                      Ver no Mapa
                    </Button>
                    
                    <Button
                      onClick={() => window.open(`tel:${professional.phone}`, '_self')}
                      size="sm"
                      className="w-full lg:w-auto"
                    >
                      <Phone className="h-4 w-4 mr-2" />
                      Ligar
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Emergency Section */}
        <div className="mt-12 bg-red-50 border-2 border-red-200 rounded-2xl p-8">
          <h3 className="text-2xl font-semibold text-red-800 mb-4">
            🚨 Em Caso de Emergência
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-red-700 mb-2">CVV - Centro de Valorização da Vida</h4>
              <p className="text-red-600 mb-2">Prevenção ao suicídio</p>
              <Button
                onClick={() => window.open('tel:188', '_self')}
                variant="secondary"
                size="sm"
              >
                <Phone className="h-4 w-4 mr-2" />
                188 (Gratuito)
              </Button>
            </div>
            
            <div>
              <h4 className="font-semibold text-red-700 mb-2">SAMU</h4>
              <p className="text-red-600 mb-2">Emergências médicas</p>
              <Button
                onClick={() => window.open('tel:192', '_self')}
                variant="secondary"
                size="sm"
              >
                <Phone className="h-4 w-4 mr-2" />
                192 (Gratuito)
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}
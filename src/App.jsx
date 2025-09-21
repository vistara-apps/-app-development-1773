import React, { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import ExperienceGrid from './components/ExperienceGrid'
import ChefModal from './components/ChefModal'
import BookingModal from './components/BookingModal'
import { mockExperiences, mockChefs } from './data/mockData'

function App() {
  const [selectedChef, setSelectedChef] = useState(null)
  const [selectedExperience, setSelectedExperience] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCuisine, setSelectedCuisine] = useState('all')
  const [priceRange, setPriceRange] = useState('all')

  const filteredExperiences = mockExperiences.filter(experience => {
    const matchesSearch = experience.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         experience.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCuisine = selectedCuisine === 'all' || experience.cuisineType === selectedCuisine
    const matchesPrice = priceRange === 'all' || 
                        (priceRange === 'under50' && experience.price < 50) ||
                        (priceRange === '50-100' && experience.price >= 50 && experience.price <= 100) ||
                        (priceRange === 'over100' && experience.price > 100)
    
    return matchesSearch && matchesCuisine && matchesPrice
  })

  const handleChefClick = (chefId) => {
    const chef = mockChefs.find(c => c.id === chefId)
    setSelectedChef(chef)
  }

  const handleBookingClick = (experience) => {
    setSelectedExperience(experience)
  }

  const handleSearch = (query) => {
    setSearchQuery(query)
  }

  return (
    <div className="min-h-screen bg-background">
      <Header onSearch={handleSearch} />
      <Hero />
      
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-xl">
        {/* Filters */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row gap-4">
            <select
              value={selectedCuisine}
              onChange={(e) => setSelectedCuisine(e.target.value)}
              className="input max-w-xs"
            >
              <option value="all">All Cuisines</option>
              <option value="Italian">Italian</option>
              <option value="French">French</option>
              <option value="Japanese">Japanese</option>
              <option value="Mexican">Mexican</option>
              <option value="Mediterranean">Mediterranean</option>
            </select>
            
            <select
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
              className="input max-w-xs"
            >
              <option value="all">All Prices</option>
              <option value="under50">Under $50</option>
              <option value="50-100">$50 - $100</option>
              <option value="over100">Over $100</option>
            </select>
          </div>
        </div>

        <ExperienceGrid 
          experiences={filteredExperiences}
          onChefClick={handleChefClick}
          onBookingClick={handleBookingClick}
        />
      </main>

      {selectedChef && (
        <ChefModal 
          chef={selectedChef} 
          onClose={() => setSelectedChef(null)} 
        />
      )}

      {selectedExperience && (
        <BookingModal 
          experience={selectedExperience} 
          onClose={() => setSelectedExperience(null)} 
        />
      )}
    </div>
  )
}

export default App
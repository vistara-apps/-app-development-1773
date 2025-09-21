import React, { useState } from 'react'
import { Search, User, Menu, X } from 'lucide-react'

export default function Header({ onSearch }) {
  const [searchQuery, setSearchQuery] = useState('')
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    onSearch(searchQuery)
  }

  return (
    <header className="bg-surface shadow-sm border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-primary">CulinaryConnect</h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-text-primary hover:text-primary transition-colors">Experiences</a>
            <a href="#" className="text-text-primary hover:text-primary transition-colors">Become a Chef</a>
            <a href="#" className="text-text-primary hover:text-primary transition-colors">About</a>
            <a href="#" className="text-text-primary hover:text-primary transition-colors">Support</a>
          </nav>

          {/* Search Bar */}
          <div className="hidden sm:block flex-1 max-w-lg mx-8">
            <form onSubmit={handleSearchSubmit} className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary w-5 h-5" />
              <input
                type="text"
                placeholder="Search experiences, cuisines, chefs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
            </form>
          </div>

          {/* User Menu & Mobile Menu Toggle */}
          <div className="flex items-center space-x-4">
            <button className="hidden md:flex items-center space-x-2 btn-secondary">
              <User className="w-5 h-5" />
              <span>Sign In</span>
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="sm:hidden pb-4">
          <form onSubmit={handleSearchSubmit} className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary w-5 h-5" />
            <input
              type="text"
              placeholder="Search experiences..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
          </form>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100">
            <nav className="flex flex-col space-y-4">
              <a href="#" className="text-text-primary hover:text-primary transition-colors">Experiences</a>
              <a href="#" className="text-text-primary hover:text-primary transition-colors">Become a Chef</a>
              <a href="#" className="text-text-primary hover:text-primary transition-colors">About</a>
              <a href="#" className="text-text-primary hover:text-primary transition-colors">Support</a>
              <button className="btn-secondary w-full">Sign In</button>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
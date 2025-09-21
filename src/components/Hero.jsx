import React from 'react'
import { ChefHat, Calendar, MapPin, Star } from 'lucide-react'

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-primary/10 via-accent/5 to-background py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-text-primary mb-6">
            Discover Culinary
            <span className="text-primary block sm:inline sm:ml-4">Experiences</span>
          </h1>
          <p className="text-xl text-text-secondary mb-8 max-w-3xl mx-auto leading-relaxed">
            Connect with local chefs for unique cooking classes, private dining experiences, 
            and culinary adventures in your area.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <button className="btn-primary text-lg px-8 py-4">
              Explore Experiences
            </button>
            <button className="btn-secondary text-lg px-8 py-4">
              Become a Chef
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="flex justify-center mb-2">
                <ChefHat className="w-8 h-8 text-primary" />
              </div>
              <div className="text-2xl font-bold text-text-primary">150+</div>
              <div className="text-text-secondary">Expert Chefs</div>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-2">
                <Calendar className="w-8 h-8 text-primary" />
              </div>
              <div className="text-2xl font-bold text-text-primary">500+</div>
              <div className="text-text-secondary">Experiences</div>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-2">
                <MapPin className="w-8 h-8 text-primary" />
              </div>
              <div className="text-2xl font-bold text-text-primary">25+</div>
              <div className="text-text-secondary">Cities</div>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-2">
                <Star className="w-8 h-8 text-primary" />
              </div>
              <div className="text-2xl font-bold text-text-primary">4.9</div>
              <div className="text-text-secondary">Avg Rating</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
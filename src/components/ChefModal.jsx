import React from 'react'
import { X, Star, Award, Calendar, MapPin } from 'lucide-react'

export default function ChefModal({ chef, onClose }) {
  if (!chef) return null

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-surface rounded-xl shadow-modal max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="relative">
          {/* Header */}
          <div className="relative h-48 bg-gradient-to-br from-primary/20 to-accent/20 rounded-t-xl">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 bg-white/90 rounded-full hover:bg-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="absolute bottom-4 left-6">
              <img
                src={chef.profilePicUrl}
                alt={chef.name}
                className="w-20 h-20 rounded-full border-4 border-white object-cover"
              />
            </div>
          </div>
          
          {/* Content */}
          <div className="p-6 pt-8">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-text-primary mb-2">
                  Chef {chef.name}
                </h2>
                <div className="flex items-center space-x-4 text-text-secondary">
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="font-medium">{chef.rating}</span>
                    <span>({chef.totalReviews} reviews)</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Award className="w-4 h-4" />
                    <span>{chef.yearsOfExperience} years experience</span>
                  </div>
                </div>
              </div>
              {chef.verificationStatus === 'verified' && (
                <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                  ✓ Verified
                </div>
              )}
            </div>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-text-primary mb-2">About</h3>
                <p className="text-text-secondary leading-relaxed">{chef.bio}</p>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-text-primary mb-3">Specialties</h3>
                <div className="flex flex-wrap gap-2">
                  {chef.specialties.map((specialty, index) => (
                    <span
                      key={index}
                      className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-text-primary mb-3">Cuisine Types</h3>
                <div className="flex flex-wrap gap-2">
                  {chef.cuisineTypes.map((cuisine, index) => (
                    <span
                      key={index}
                      className="bg-accent/10 text-accent px-3 py-1 rounded-full text-sm font-medium"
                    >
                      {cuisine}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                  <Calendar className="w-5 h-5 text-primary" />
                  <div>
                    <div className="font-medium text-text-primary">Experiences</div>
                    <div className="text-text-secondary">{chef.totalExperiences} hosted</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                  <MapPin className="w-5 h-5 text-primary" />
                  <div>
                    <div className="font-medium text-text-primary">Location</div>
                    <div className="text-text-secondary">{chef.location}</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-8 pt-6 border-t border-gray-100">
              <button
                onClick={onClose}
                className="w-full btn-primary"
              >
                View Chef's Experiences
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
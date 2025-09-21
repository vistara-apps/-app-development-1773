import React from 'react'
import { Star, Clock, Users, MapPin } from 'lucide-react'

export default function ExperienceCard({ experience, onChefClick, onBookingClick }) {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    })
  }

  const formatTime = (dateString) => {
    return new Date(dateString).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    })
  }

  return (
    <div className="card group cursor-pointer transform hover:scale-[1.02] transition-all duration-200">
      <div className="relative overflow-hidden rounded-lg mb-4">
        <img
          src={experience.imageUrl}
          alt={experience.title}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md">
          <span className="text-sm font-medium text-primary">
            ${experience.price}
          </span>
        </div>
      </div>
      
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="inline-block bg-primary/10 text-primary text-xs font-medium px-2 py-1 rounded-full">
            {experience.cuisineType}
          </span>
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 text-yellow-400 fill-current" />
            <span className="text-sm font-medium">{experience.rating}</span>
            <span className="text-sm text-text-secondary">({experience.reviewCount})</span>
          </div>
        </div>
        
        <h3 className="text-lg font-semibold text-text-primary line-clamp-2">
          {experience.title}
        </h3>
        
        <p className="text-text-secondary text-sm line-clamp-2">
          {experience.description}
        </p>
        
        <div className="space-y-2 text-sm text-text-secondary">
          <div className="flex items-center space-x-2">
            <Clock className="w-4 h-4" />
            <span>{formatDate(experience.dateTime)} at {formatTime(experience.dateTime)}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Users className="w-4 h-4" />
            <span>{experience.maxAttendees - experience.bookedAttendees} spots left</span>
          </div>
          <div className="flex items-center space-x-2">
            <MapPin className="w-4 h-4" />
            <span>{experience.location}</span>
          </div>
        </div>
        
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <button
            onClick={() => onChefClick(experience.chefId)}
            className="flex items-center space-x-2 text-text-secondary hover:text-primary transition-colors"
          >
            <img
              src={experience.chefAvatar}
              alt={experience.chefName}
              className="w-8 h-8 rounded-full object-cover"
            />
            <span className="text-sm font-medium">Chef {experience.chefName}</span>
          </button>
          
          <button
            onClick={() => onBookingClick(experience)}
            className="btn-primary py-2 px-4 text-sm"
          >
            Book Now
          </button>
        </div>
      </div>
    </div>
  )
}
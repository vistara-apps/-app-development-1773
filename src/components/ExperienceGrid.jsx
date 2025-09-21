import React from 'react'
import ExperienceCard from './ExperienceCard'

export default function ExperienceGrid({ experiences, onChefClick, onBookingClick }) {
  return (
    <section>
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-semibold text-text-primary">
          Featured Experiences
        </h2>
        <span className="text-text-secondary">
          {experiences.length} experiences found
        </span>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {experiences.map((experience) => (
          <ExperienceCard
            key={experience.id}
            experience={experience}
            onChefClick={onChefClick}
            onBookingClick={onBookingClick}
          />
        ))}
      </div>
      
      {experiences.length === 0 && (
        <div className="text-center py-16">
          <p className="text-text-secondary text-lg">
            No experiences found matching your criteria.
          </p>
          <p className="text-text-secondary mt-2">
            Try adjusting your filters or search terms.
          </p>
        </div>
      )}
    </section>
  )
}
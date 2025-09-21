import React, { useState } from 'react'
import { X, Calendar, Clock, Users, MapPin, Star, CreditCard } from 'lucide-react'

export default function BookingModal({ experience, onClose }) {
  const [attendees, setAttendees] = useState(1)
  const [selectedDate, setSelectedDate] = useState('')
  const [step, setStep] = useState('details') // 'details' | 'payment' | 'confirmation'

  if (!experience) return null

  const totalPrice = experience.price * attendees
  const availableSpots = experience.maxAttendees - experience.bookedAttendees

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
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

  const handleBooking = () => {
    setStep('payment')
  }

  const handlePayment = () => {
    setStep('confirmation')
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-surface rounded-xl shadow-modal max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="relative">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-100">
            <h2 className="text-xl font-semibold text-text-primary">
              {step === 'details' && 'Book Experience'}
              {step === 'payment' && 'Payment Details'}
              {step === 'confirmation' && 'Booking Confirmed!'}
            </h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          
          {/* Content */}
          <div className="p-6">
            {step === 'details' && (
              <div className="space-y-6">
                {/* Experience Details */}
                <div className="flex space-x-4">
                  <img
                    src={experience.imageUrl}
                    alt={experience.title}
                    className="w-20 h-20 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-text-primary">{experience.title}</h3>
                    <p className="text-text-secondary text-sm">with Chef {experience.chefName}</p>
                    <div className="flex items-center space-x-1 mt-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-sm">{experience.rating} ({experience.reviewCount} reviews)</span>
                    </div>
                  </div>
                </div>
                
                {/* Date & Time */}
                <div className="space-y-3">
                  <h4 className="font-medium text-text-primary">Date & Time</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="flex items-center space-x-2 p-3 border border-gray-200 rounded-lg">
                      <Calendar className="w-5 h-5 text-primary" />
                      <span className="text-sm">{formatDate(experience.dateTime)}</span>
                    </div>
                    <div className="flex items-center space-x-2 p-3 border border-gray-200 rounded-lg">
                      <Clock className="w-5 h-5 text-primary" />
                      <span className="text-sm">{formatTime(experience.dateTime)}</span>
                    </div>
                  </div>
                </div>
                
                {/* Location */}
                <div className="space-y-3">
                  <h4 className="font-medium text-text-primary">Location</h4>
                  <div className="flex items-center space-x-2 p-3 border border-gray-200 rounded-lg">
                    <MapPin className="w-5 h-5 text-primary" />
                    <span className="text-sm">{experience.location}</span>
                  </div>
                </div>
                
                {/* Number of Attendees */}
                <div className="space-y-3">
                  <h4 className="font-medium text-text-primary">Number of Attendees</h4>
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={() => setAttendees(Math.max(1, attendees - 1))}
                      className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors"
                    >
                      -
                    </button>
                    <span className="text-lg font-medium min-w-[3rem] text-center">{attendees}</span>
                    <button
                      onClick={() => setAttendees(Math.min(availableSpots, attendees + 1))}
                      className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors"
                    >
                      +
                    </button>
                    <span className="text-sm text-text-secondary">
                      ({availableSpots} spots available)
                    </span>
                  </div>
                </div>
                
                {/* Dietary Restrictions */}
                <div className="space-y-3">
                  <h4 className="font-medium text-text-primary">Dietary Restrictions (Optional)</h4>
                  <textarea
                    placeholder="Please let us know about any dietary restrictions or allergies..."
                    className="w-full p-3 border border-gray-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    rows={3}
                  />
                </div>
                
                {/* Price Summary */}
                <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                  <div className="flex justify-between">
                    <span>Price per person</span>
                    <span>${experience.price}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Attendees</span>
                    <span>{attendees}</span>
                  </div>
                  <div className="border-t border-gray-200 pt-2 flex justify-between font-semibold">
                    <span>Total</span>
                    <span>${totalPrice}</span>
                  </div>
                </div>
                
                <button
                  onClick={handleBooking}
                  className="w-full btn-primary"
                >
                  Continue to Payment
                </button>
              </div>
            )}
            
            {step === 'payment' && (
              <div className="space-y-6">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-medium text-text-primary mb-2">Booking Summary</h4>
                  <div className="text-sm space-y-1">
                    <div className="flex justify-between">
                      <span>{experience.title}</span>
                      <span>${totalPrice}</span>
                    </div>
                    <div className="flex justify-between text-text-secondary">
                      <span>{attendees} attendee(s)</span>
                      <span>{formatDate(experience.dateTime)}</span>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-medium text-text-primary">Payment Information</h4>
                  
                  <div className="space-y-3">
                    <input
                      type="text"
                      placeholder="Cardholder Name"
                      className="input"
                    />
                    <input
                      type="text"
                      placeholder="Card Number"
                      className="input"
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="text"
                        placeholder="MM/YY"
                        className="input"
                      />
                      <input
                        type="text"
                        placeholder="CVV"
                        className="input"
                      />
                    </div>
                  </div>
                </div>
                
                <div className="flex space-x-3">
                  <button
                    onClick={() => setStep('details')}
                    className="flex-1 btn-secondary"
                  >
                    Back
                  </button>
                  <button
                    onClick={handlePayment}
                    className="flex-1 btn-primary flex items-center justify-center space-x-2"
                  >
                    <CreditCard className="w-5 h-5" />
                    <span>Pay ${totalPrice}</span>
                  </button>
                </div>
              </div>
            )}
            
            {step === 'confirmation' && (
              <div className="text-center space-y-6 py-8">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                  <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-xl">✓</span>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-2xl font-bold text-text-primary mb-2">
                    Booking Confirmed!
                  </h3>
                  <p className="text-text-secondary">
                    Your culinary experience has been successfully booked.
                  </p>
                </div>
                
                <div className="bg-gray-50 p-4 rounded-lg text-left">
                  <h4 className="font-medium text-text-primary mb-3">Booking Details</h4>
                  <div className="space-y-2 text-sm">
                    <div><strong>Experience:</strong> {experience.title}</div>
                    <div><strong>Chef:</strong> {experience.chefName}</div>
                    <div><strong>Date:</strong> {formatDate(experience.dateTime)}</div>
                    <div><strong>Time:</strong> {formatTime(experience.dateTime)}</div>
                    <div><strong>Location:</strong> {experience.location}</div>
                    <div><strong>Attendees:</strong> {attendees}</div>
                    <div><strong>Total Paid:</strong> ${totalPrice}</div>
                  </div>
                </div>
                
                <p className="text-sm text-text-secondary">
                  A confirmation email has been sent to your email address with all the details.
                  The chef will contact you 24 hours before the experience.
                </p>
                
                <button
                  onClick={onClose}
                  className="btn-primary"
                >
                  Close
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
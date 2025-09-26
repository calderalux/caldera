import React from 'react'
import { MapPin, Calendar, Users } from 'lucide-react'
import Button from '../common/Button'

interface PlanningFormProps {
  className?: string
}

const PlanningForm: React.FC<PlanningFormProps> = ({ className = '' }) => {
  return (
    <div className={`bg-bg-2 rounded-2xl shadow-luxury-lg p-8 mb-16 ${className}`}>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        {/* Location Input */}
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <MapPin className="h-5 w-5 text-text-tertiary" />
          </div>
          <input
            type="text"
            placeholder="Enter your destination"
            className="w-full pl-12 pr-4 py-4 bg-bg-1 border border-gray-200 rounded-lg text-body placeholder-text-tertiary focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-200"
          />
        </div>
        
        {/* Date Input */}
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Calendar className="h-5 w-5 text-text-tertiary" />
          </div>
          <input
            type="date"
            className="w-full pl-12 pr-4 py-4 bg-bg-1 border border-gray-200 rounded-lg text-body text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-200"
          />
        </div>
        
        {/* Guests Input */}
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Users className="h-5 w-5 text-text-tertiary" />
          </div>
          <select className="w-full pl-12 pr-4 py-4 bg-bg-1 border border-gray-200 rounded-lg text-body text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-200 appearance-none">
            <option value="">Select guests</option>
            <option value="1">1 Guest</option>
            <option value="2">2 Guests</option>
            <option value="3">3 Guests</option>
            <option value="4">4 Guests</option>
            <option value="5+">5+ Guests</option>
          </select>
        </div>
        
        {/* Search Button */}
        <Button size="lg" className="w-full">
          Search
        </Button>
      </div>
      
      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button variant="primary" size="lg">
          Start Planning
        </Button>
        <Button variant="outline" size="lg">
          Browse experiences
        </Button>
      </div>
    </div>
  )
}

export default PlanningForm

import React, { useState, useEffect } from 'react';
import { Star, MapPin, Clock, ArrowRight } from 'lucide-react';

const TechnicianMatching = ({ bookingData, onNext, onBack }) => {
  const [technicians, setTechnicians] = useState([]);
  const [selectedTechnician, setSelectedTechnician] = useState(null);
  const [loading, setLoading] = useState(true);

  // Mock technician data
  const mockTechnicians = [
    {
      id: 1,
      name: 'Alex Johnson',
      rating: 4.9,
      reviews: 127,
      distance: '0.8 miles away',
      eta: '25 mins',
      specialties: ['iPhone', 'Screen Repair'],
      profileImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
      completedJobs: 245,
      price: 89,
    },
    {
      id: 2,
      name: 'Sarah Chen',
      rating: 4.8,
      reviews: 89,
      distance: '1.2 miles away',
      eta: '30 mins',
      specialties: ['Android', 'Battery'],
      profileImage: 'https://images.unsplash.com/photo-1494790108755-2616b612d7c9?w=100&h=100&fit=crop&crop=face',
      completedJobs: 178,
      price: 85,
    },
    {
      id: 3,
      name: 'Mike Rodriguez',
      rating: 4.7,
      reviews: 156,
      distance: '2.1 miles away',
      eta: '45 mins',
      specialties: ['Water Damage', 'All Devices'],
      profileImage: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop&crop=face',
      completedJobs: 312,
      price: 95,
    },
  ];

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setTechnicians(mockTechnicians);
      setLoading(false);
    }, 1500);
  }, []);

  const handleSelectTechnician = (technician) => {
    setSelectedTechnician(technician);
  };

  const handleNext = () => {
    if (selectedTechnician) {
      onNext({
        selectedTechnician: selectedTechnician,
        quotedPrice: selectedTechnician.price,
      });
    }
  };

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="text-center space-y-6">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold text-text">Finding technicians...</h1>
            <p className="text-muted">Matching you with certified professionals nearby</p>
          </div>
          
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="card animate-pulse">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-gray-200 rounded-full"></div>
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/3"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-text">Available Technicians</h1>
        <p className="text-muted">Choose a certified professional for your repair</p>
      </div>

      {/* Service Summary */}
      <div className="bg-primary/5 rounded-lg p-4 space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-muted">Device:</span>
          <span className="font-medium text-text">{bookingData.deviceType}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted">Issue:</span>
          <span className="font-medium text-text">{bookingData.issueDescription}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted">Time:</span>
          <span className="font-medium text-text">{bookingData.selectedTime}</span>
        </div>
      </div>

      {/* Technician List */}
      <div className="space-y-4">
        {technicians.map((technician) => (
          <button
            key={technician.id}
            onClick={() => handleSelectTechnician(technician)}
            className={`w-full card text-left transition-all duration-200 hover:shadow-lg ${
              selectedTechnician?.id === technician.id
                ? 'border-2 border-primary bg-primary/5'
                : 'border border-gray-200'
            }`}
          >
            <div className="flex items-start space-x-4">
              <img
                src={technician.profileImage}
                alt={technician.name}
                className="w-16 h-16 rounded-full object-cover"
              />
              
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <h3 className="font-semibold text-text">{technician.name}</h3>
                    
                    <div className="flex items-center space-x-4 text-sm text-muted">
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 fill-current text-accent" />
                        <span>{technician.rating}</span>
                        <span>({technician.reviews} reviews)</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MapPin className="w-4 h-4" />
                        <span>{technician.distance}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-1 text-sm text-muted">
                      <Clock className="w-4 h-4" />
                      <span>ETA: {technician.eta}</span>
                    </div>
                    
                    <div className="flex flex-wrap gap-2 mt-2">
                      {technician.specialties.map((specialty) => (
                        <span
                          key={specialty}
                          className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full"
                        >
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="text-2xl font-bold text-text">${technician.price}</div>
                    <div className="text-xs text-muted">{technician.completedJobs} jobs</div>
                  </div>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Navigation */}
      <div className="flex justify-between pt-4">
        <button onClick={onBack} className="btn-secondary">
          Back
        </button>
        <button
          onClick={handleNext}
          disabled={!selectedTechnician}
          className={`btn-primary inline-flex items-center space-x-2 ${
            !selectedTechnician ? 'opacity-50 cursor-not-allowed' : ''
          }`}
        >
          <span>Book Now</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default TechnicianMatching;
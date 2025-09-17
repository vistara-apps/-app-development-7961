import React, { useState, useEffect } from 'react';
import { MapPin, Navigation, ArrowRight } from 'lucide-react';

const LocationInput = ({ onNext, onBack }) => {
  const [location, setLocation] = useState('');
  const [coordinates, setCoordinates] = useState(null);
  const [isDetecting, setIsDetecting] = useState(false);
  const [selectedTime, setSelectedTime] = useState('');

  const timeSlots = [
    'ASAP (within 2 hours)',
    'Today (3-6 PM)',
    'Tomorrow (9 AM - 12 PM)',
    'Tomorrow (1-4 PM)',
    'Tomorrow (5-8 PM)',
    'Custom time',
  ];

  const detectLocation = () => {
    setIsDetecting(true);
    
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const coords = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          };
          setCoordinates(coords);
          
          // Simulate reverse geocoding
          setLocation(`${coords.latitude.toFixed(4)}, ${coords.longitude.toFixed(4)}`);
          setIsDetecting(false);
        },
        (error) => {
          console.error('Geolocation error:', error);
          setIsDetecting(false);
          alert('Unable to detect location. Please enter manually.');
        }
      );
    } else {
      setIsDetecting(false);
      alert('Geolocation is not supported by this browser.');
    }
  };

  const handleNext = () => {
    if (location && selectedTime) {
      onNext({
        location: location,
        coordinates: coordinates,
        selectedTime: selectedTime,
      });
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-text">Where should we come?</h1>
        <p className="text-muted">Enter your location and preferred time</p>
      </div>

      {/* Location Input */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-text">Location</h2>
        
        <div className="space-y-3">
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted" />
            <input
              type="text"
              placeholder="Enter your address..."
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-lg focus:border-primary focus:outline-none"
            />
          </div>
          
          <button
            onClick={detectLocation}
            disabled={isDetecting}
            className="w-full btn-secondary inline-flex items-center justify-center space-x-2"
          >
            <Navigation className={`w-4 h-4 ${isDetecting ? 'animate-spin' : ''}`} />
            <span>{isDetecting ? 'Detecting...' : 'Use Current Location'}</span>
          </button>
        </div>

        {/* Map Preview */}
        {coordinates && (
          <div className="bg-gray-100 rounded-lg h-48 flex items-center justify-center">
            <div className="text-center space-y-2">
              <MapPin className="w-8 h-8 text-primary mx-auto" />
              <div className="text-sm text-muted">
                Location: {coordinates.latitude.toFixed(4)}, {coordinates.longitude.toFixed(4)}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Time Selection */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-text">Preferred Time</h2>
        <div className="space-y-3">
          {timeSlots.map((slot) => (
            <button
              key={slot}
              onClick={() => setSelectedTime(slot)}
              className={`w-full p-4 rounded-lg border-2 transition-all duration-200 text-left ${
                selectedTime === slot
                  ? 'border-primary bg-primary/5 text-primary'
                  : 'border-gray-200 hover:border-primary/50 text-text'
              }`}
            >
              <div className="font-medium">{slot}</div>
            </button>
          ))}
        </div>
        
        {selectedTime === 'Custom time' && (
          <input
            type="datetime-local"
            className="w-full p-4 border border-gray-200 rounded-lg focus:border-primary focus:outline-none"
            onChange={(e) => setSelectedTime(e.target.value)}
          />
        )}
      </div>

      {/* Navigation */}
      <div className="flex justify-between pt-4">
        <button onClick={onBack} className="btn-secondary">
          Back
        </button>
        <button
          onClick={handleNext}
          disabled={!location || !selectedTime}
          className={`btn-primary inline-flex items-center space-x-2 ${
            !location || !selectedTime ? 'opacity-50 cursor-not-allowed' : ''
          }`}
        >
          <span>Find Technicians</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default LocationInput;
import React from 'react';
import { Calendar, MapPin, User, DollarSign, Shield, ArrowRight } from 'lucide-react';

const BookingConfirmation = ({ bookingData, onConfirm, onBack }) => {
  const { selectedTechnician, quotedPrice, deviceType, issueDescription, location, selectedTime } = bookingData;

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-text">Confirm Your Booking</h1>
        <p className="text-muted">Review your repair details before proceeding</p>
      </div>

      {/* Booking Summary */}
      <div className="card space-y-6">
        <h2 className="text-xl font-semibold text-text border-b border-gray-100 pb-4">
          Booking Summary
        </h2>

        {/* Technician Info */}
        <div className="flex items-center space-x-4">
          <img
            src={selectedTechnician.profileImage}
            alt={selectedTechnician.name}
            className="w-16 h-16 rounded-full object-cover"
          />
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-text">{selectedTechnician.name}</h3>
                <div className="flex items-center space-x-2 text-sm text-muted">
                  <span>⭐ {selectedTechnician.rating}</span>
                  <span>•</span>
                  <span>{selectedTechnician.reviews} reviews</span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-text">${quotedPrice}</div>
                <div className="text-xs text-muted">Fixed price</div>
              </div>
            </div>
          </div>
        </div>

        {/* Service Details */}
        <div className="space-y-4">
          <div className="flex items-start space-x-3">
            <User className="w-5 h-5 text-primary mt-0.5" />
            <div>
              <div className="font-medium text-text">Device & Issue</div>
              <div className="text-muted">{deviceType} - {issueDescription}</div>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <MapPin className="w-5 h-5 text-primary mt-0.5" />
            <div>
              <div className="font-medium text-text">Service Location</div>
              <div className="text-muted">{location}</div>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <Calendar className="w-5 h-5 text-primary mt-0.5" />
            <div>
              <div className="font-medium text-text">Scheduled Time</div>
              <div className="text-muted">{selectedTime}</div>
            </div>
          </div>
        </div>

        {/* Price Breakdown */}
        <div className="border-t border-gray-100 pt-4 space-y-3">
          <div className="flex justify-between text-muted">
            <span>Service Fee</span>
            <span>${quotedPrice}</span>
          </div>
          <div className="flex justify-between text-muted">
            <span>Travel Fee</span>
            <span>Included</span>
          </div>
          <div className="flex justify-between text-lg font-semibold text-text border-t border-gray-100 pt-3">
            <span>Total</span>
            <span>${quotedPrice}</span>
          </div>
        </div>
      </div>

      {/* Warranty & Guarantee */}
      <div className="bg-primary/5 rounded-lg p-6 space-y-4">
        <div className="flex items-center space-x-2">
          <Shield className="w-5 h-5 text-primary" />
          <h3 className="font-semibold text-text">Warranty & Guarantee</h3>
        </div>
        <ul className="space-y-2 text-sm text-muted">
          <li>• 30-day warranty on all parts and labor</li>
          <li>• 100% satisfaction guarantee</li>
          <li>• Licensed and insured technician</li>
          <li>• Secure payment processing</li>
        </ul>
      </div>

      {/* Terms */}
      <div className="text-center text-sm text-muted">
        By proceeding, you agree to our{' '}
        <a href="#" className="text-primary underline">Terms of Service</a>{' '}
        and{' '}
        <a href="#" className="text-primary underline">Privacy Policy</a>
      </div>

      {/* Navigation */}
      <div className="flex justify-between pt-4">
        <button onClick={onBack} className="btn-secondary">
          Back
        </button>
        <button
          onClick={onConfirm}
          className="btn-primary inline-flex items-center space-x-2"
        >
          <span>Proceed to Payment</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default BookingConfirmation;
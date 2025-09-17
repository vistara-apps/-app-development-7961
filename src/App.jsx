import React, { useState } from 'react';
import AppShell from './components/AppShell';
import LandingPage from './components/LandingPage';
import DeviceSelection from './components/DeviceSelection';
import LocationInput from './components/LocationInput';
import TechnicianMatching from './components/TechnicianMatching';
import BookingConfirmation from './components/BookingConfirmation';
import PaymentProcessing from './components/PaymentProcessing';

function App() {
  const [currentStep, setCurrentStep] = useState('landing');
  const [bookingData, setBookingData] = useState({
    deviceType: '',
    issueDescription: '',
    location: null,
    selectedTime: '',
    selectedTechnician: null,
    quotedPrice: 0,
  });

  const updateBookingData = (data) => {
    setBookingData(prev => ({ ...prev, ...data }));
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 'landing':
        return <LandingPage onStart={() => setCurrentStep('device-selection')} />;
      case 'device-selection':
        return (
          <DeviceSelection 
            onNext={(deviceData) => {
              updateBookingData(deviceData);
              setCurrentStep('location-input');
            }}
            onBack={() => setCurrentStep('landing')}
          />
        );
      case 'location-input':
        return (
          <LocationInput 
            onNext={(locationData) => {
              updateBookingData(locationData);
              setCurrentStep('technician-matching');
            }}
            onBack={() => setCurrentStep('device-selection')}
          />
        );
      case 'technician-matching':
        return (
          <TechnicianMatching 
            bookingData={bookingData}
            onNext={(technicianData) => {
              updateBookingData(technicianData);
              setCurrentStep('booking-confirmation');
            }}
            onBack={() => setCurrentStep('location-input')}
          />
        );
      case 'booking-confirmation':
        return (
          <BookingConfirmation 
            bookingData={bookingData}
            onConfirm={() => setCurrentStep('payment-processing')}
            onBack={() => setCurrentStep('technician-matching')}
          />
        );
      case 'payment-processing':
        return (
          <PaymentProcessing 
            bookingData={bookingData}
            onComplete={() => setCurrentStep('landing')}
          />
        );
      default:
        return <LandingPage onStart={() => setCurrentStep('device-selection')} />;
    }
  };

  return (
    <AppShell>
      {renderCurrentStep()}
    </AppShell>
  );
}

export default App;
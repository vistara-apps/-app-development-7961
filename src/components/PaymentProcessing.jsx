import React, { useState, useEffect } from 'react';
import { CreditCard, CheckCircle, Clock, ArrowRight, Home } from 'lucide-react';

const PaymentProcessing = ({ bookingData, onComplete }) => {
  const [paymentStep, setPaymentStep] = useState('payment'); // payment -> processing -> success
  const [paymentMethod, setPaymentMethod] = useState('');

  const paymentMethods = [
    { id: 'card', name: 'Credit/Debit Card', icon: CreditCard },
    { id: 'apple', name: 'Apple Pay', icon: CreditCard },
    { id: 'google', name: 'Google Pay', icon: CreditCard },
  ];

  const processPayment = () => {
    if (!paymentMethod) return;
    
    setPaymentStep('processing');
    
    // Simulate payment processing
    setTimeout(() => {
      setPaymentStep('success');
    }, 3000);
  };

  const renderPaymentForm = () => (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-text">Payment</h1>
        <p className="text-muted">Complete your booking with secure payment</p>
      </div>

      {/* Order Summary */}
      <div className="card space-y-4">
        <h2 className="font-semibold text-text">Order Summary</h2>
        <div className="flex justify-between">
          <span className="text-muted">Technician: {bookingData.selectedTechnician?.name}</span>
          <span className="font-medium text-text">${bookingData.quotedPrice}</span>
        </div>
        <div className="flex justify-between border-t border-gray-100 pt-4">
          <span className="font-semibold text-text">Total</span>
          <span className="font-bold text-xl text-text">${bookingData.quotedPrice}</span>
        </div>
      </div>

      {/* Payment Methods */}
      <div className="space-y-4">
        <h2 className="font-semibold text-text">Payment Method</h2>
        <div className="space-y-3">
          {paymentMethods.map((method) => (
            <button
              key={method.id}
              onClick={() => setPaymentMethod(method.id)}
              className={`w-full p-4 rounded-lg border-2 transition-all duration-200 text-left flex items-center space-x-3 ${
                paymentMethod === method.id
                  ? 'border-primary bg-primary/5'
                  : 'border-gray-200 hover:border-primary/50'
              }`}
            >
              <method.icon className="w-5 h-5 text-muted" />
              <span className="font-medium text-text">{method.name}</span>
            </button>
          ))}
        </div>

        {paymentMethod === 'card' && (
          <div className="space-y-4 mt-4">
            <input
              type="text"
              placeholder="Card Number"
              className="w-full p-4 border border-gray-200 rounded-lg focus:border-primary focus:outline-none"
            />
            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="MM/YY"
                className="w-full p-4 border border-gray-200 rounded-lg focus:border-primary focus:outline-none"
              />
              <input
                type="text"
                placeholder="CVV"
                className="w-full p-4 border border-gray-200 rounded-lg focus:border-primary focus:outline-none"
              />
            </div>
            <input
              type="text"
              placeholder="Cardholder Name"
              className="w-full p-4 border border-gray-200 rounded-lg focus:border-primary focus:outline-none"
            />
          </div>
        )}
      </div>

      <button
        onClick={processPayment}
        disabled={!paymentMethod}
        className={`w-full btn-primary text-lg py-4 ${
          !paymentMethod ? 'opacity-50 cursor-not-allowed' : ''
        }`}
      >
        Pay ${bookingData.quotedPrice}
      </button>
    </div>
  );

  const renderProcessing = () => (
    <div className="text-center space-y-6">
      <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
        <Clock className="w-8 h-8 text-primary animate-spin" />
      </div>
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-text">Processing Payment...</h1>
        <p className="text-muted">Please wait while we process your payment securely</p>
      </div>
    </div>
  );

  const renderSuccess = () => (
    <div className="text-center space-y-8">
      <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
        <CheckCircle className="w-12 h-12 text-green-600" />
      </div>
      
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-text">Booking Confirmed!</h1>
        <p className="text-muted">Your repair has been scheduled successfully</p>
      </div>

      <div className="card text-left space-y-4">
        <h2 className="font-semibold text-text">Booking Details</h2>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted">Booking ID:</span>
            <span className="font-medium text-text">#FXR-{Date.now().toString().slice(-6)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted">Technician:</span>
            <span className="font-medium text-text">{bookingData.selectedTechnician?.name}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted">Time:</span>
            <span className="font-medium text-text">{bookingData.selectedTime}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted">Amount Paid:</span>
            <span className="font-medium text-text">${bookingData.quotedPrice}</span>
          </div>
        </div>
      </div>

      <div className="bg-primary/5 rounded-lg p-6 space-y-3">
        <h3 className="font-semibold text-text">What's Next?</h3>
        <ul className="text-sm text-muted space-y-2">
          <li>• Your technician will call you 15 minutes before arrival</li>
          <li>• You'll receive SMS updates on their location</li>
          <li>• Payment is secured and will be processed after completion</li>
          <li>• Rate your experience to help other customers</li>
        </ul>
      </div>

      <button
        onClick={onComplete}
        className="btn-primary inline-flex items-center space-x-2"
      >
        <Home className="w-4 h-4" />
        <span>Return Home</span>
      </button>
    </div>
  );

  return (
    <div className="max-w-2xl mx-auto">
      {paymentStep === 'payment' && renderPaymentForm()}
      {paymentStep === 'processing' && renderProcessing()}
      {paymentStep === 'success' && renderSuccess()}
    </div>
  );
};

export default PaymentProcessing;